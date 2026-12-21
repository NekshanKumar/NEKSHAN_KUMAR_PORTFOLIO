import { useCallback, useEffect, useRef, useState } from 'react'
import { lineEnds } from '../../data/voice'
import { pickVoice, pitchFor, toSpeakableText } from './useSpeech'

const MS_PER_CHAR = 62 // reading pace when nothing is spoken
const MIN_LINE_MS = 1800
const START_TIMEOUT_MS = 4000

/** Splits text into sentences; one long utterance gets cut off in Chrome. */
const sentences = (text) =>
  (text.match(/[^.!?।]+[.!?।]*/gu) || [text])
    .reduce((out, part) => {
      // "Next.js" and "3.5" are not sentence ends, so rejoin what they split.
      if (out.length && !/^\s/.test(part)) out[out.length - 1] += part
      else out.push(part)
      return out
    }, [])
    .map((s) => s.trim())
    .filter(Boolean)

/** A markdown answer as the sentences to say aloud. */
export const toLines = (markdown) =>
  markdown
    .split('\n')
    .map(toSpeakableText)
    .filter((l) => /[\p{L}\p{N}]/u.test(l))
    .flatMap(sentences)

/**
 * Plays a list of lines aloud, reporting which one is current so the page can
 * follow along. Uses a recording when there is one, then the browser's voice,
 * then silent timed captions, so a tour always moves forward.
 *
 * pause() returns a position to hand back to play() as `from`. Speech restarts
 * the interrupted line: speechSynthesis.pause() is unreliable, and stops for
 * good on Android.
 */
export const useNarrator = () => {
  const [speaking, setSpeaking] = useState(false)
  const run = useRef(0) // bumped to orphan callbacks from whatever played before
  const audio = useRef(null)
  const timer = useRef(0)
  const words = useRef(null) // for his mouth; see companion/mouth.js
  const saying = useRef('') // what the speakers are playing, for the microphone
  const hushed = useRef(0)
  const context = useRef(null)

  const halt = useCallback(() => {
    run.current += 1
    clearTimeout(timer.current)
    if ('speechSynthesis' in window) window.speechSynthesis.cancel()
    const time = audio.current ? audio.current.currentTime : 0
    if (audio.current) audio.current.pause()
    audio.current = null
    words.current = null
    clearTimeout(hushed.current)
    // The room takes a moment to go quiet
    hushed.current = setTimeout(() => { saying.current = '' }, 700)
    setSpeaking(false)
    return { time }
  }, [])

  /** Reads how loud a recording is as it plays, to open his mouth by. */
  const listenTo = useCallback((el) => {
    try {
      if (!context.current) context.current = new (window.AudioContext || window.webkitAudioContext)()
      const ctx = context.current
      ctx.resume()
      const meter = ctx.createAnalyser()
      meter.fftSize = 512
      ctx.createMediaElementSource(el).connect(meter)
      meter.connect(ctx.destination)
      const data = new Uint8Array(meter.fftSize)
      return () => {
        meter.getByteTimeDomainData(data)
        let sum = 0
        data.forEach((v) => { sum += ((v - 128) / 128) ** 2 })
        return Math.min(1, Math.sqrt(sum / data.length) * 5)
      }
    } catch {
      return () => 0
    }
  }, [])

  const play = useCallback(
    ({ lines, clip, lang, muted, from = { line: 0, time: 0 }, onLine, onEnd }) => {
      halt()
      const id = run.current
      const live = () => run.current === id
      const goTo = (i) => onLine && onLine(i)
      const end = () => {
        if (!live()) return
        setSpeaking(false)
        audio.current = null
        words.current = null
        clearTimeout(hushed.current)
        hushed.current = setTimeout(() => { saying.current = '' }, 700)
        if (onEnd) onEnd()
      }

      const caption = (i) => {
        if (!live()) return
        if (i >= lines.length) {
          end()
          return
        }
        goTo(i)
        words.current = { text: lines[i], from: 0, at: performance.now() }
        timer.current = setTimeout(
          () => caption(i + 1),
          Math.max(MIN_LINE_MS, lines[i].length * MS_PER_CHAR)
        )
      }

      const say = (i) => {
        if (!live()) return
        if (i >= lines.length) {
          end()
          return
        }
        const silent = () => {
          if (!live()) return
          clearTimeout(timer.current)
          saying.current = ''
          caption(i)
        }
        const voice = pickVoice(lang)
        if (voice === null) {
          silent()
          return
        }
        goTo(i)
        clearTimeout(hushed.current)
        saying.current = `${i > 0 ? lines[i - 1] : ''} ${lines[i]}`
        const utterance = new window.SpeechSynthesisUtterance(lines[i])
        utterance.lang = lang
        if (voice) utterance.voice = voice
        utterance.pitch = pitchFor(voice, lang)
        utterance.rate = 1.02
        utterance.onstart = () => {
          if (!live()) return
          clearTimeout(timer.current)
          words.current = { text: lines[i], from: 0, at: performance.now() }
        }
        utterance.onboundary = (e) => {
          if (live()) words.current = { text: lines[i], from: e.charIndex, at: performance.now(), marked: true }
        }
        utterance.onend = () => {
          if (!live()) return
          clearTimeout(timer.current)
          say(i + 1)
        }
        utterance.onerror = silent
        // Some systems accept speech and never play it.
        timer.current = setTimeout(silent, START_TIMEOUT_MS)
        window.speechSynthesis.speak(utterance)
      }

      const playClip = () => {
        const el = new Audio(clip)
        audio.current = el
        clearTimeout(hushed.current)
        saying.current = lines.join(' ')
        words.current = { level: listenTo(el) }
        // One recording covers every line. Without marks, each gets its share
        // by length.
        const total = lines.reduce((n, l) => n + l.length, 0)
        let sum = 0
        const marked = lineEnds(clip)
        const ends = marked && marked.length === lines.length ? marked : lines.map((l) => {
          sum += l.length
          return sum / total
        })
        let shown = from.line
        goTo(shown)
        el.ontimeupdate = () => {
          if (!live() || !Number.isFinite(el.duration)) return
          const i = ends.findIndex((e) => el.currentTime / el.duration < e)
          if (i >= 0 && i !== shown) {
            shown = i
            goTo(i)
          }
        }
        const failed = () => {
          if (!live() || audio.current !== el) return
          audio.current = null
          say(from.line)
        }
        // Browser recordings can leave their length out until read to the end
        el.onloadedmetadata = () => {
          if (el.duration !== Infinity) return
          const { ontimeupdate } = el
          el.ontimeupdate = () => {
            el.ontimeupdate = ontimeupdate
            el.currentTime = from.time || 0
          }
          el.currentTime = 1e7
        }
        el.onended = end
        el.onerror = failed
        if (from.time) el.currentTime = from.time
        el.play().catch(failed)
      }

      setSpeaking(true)
      if (muted) caption(from.line)
      else if (clip) playClip()
      else say(from.line)
    },
    [halt, listenTo]
  )

  // Ask for the voices early, so they have arrived by the first sentence.
  useEffect(() => {
    if ('speechSynthesis' in window) window.speechSynthesis.getVoices()
  }, [])

  // Never leave a voice talking after whatever used it has closed.
  useEffect(() => () => {
    halt()
    if (context.current) context.current.close()
    context.current = null
  }, [halt])

  return { speaking, play, pause: halt, words, saying }
}
