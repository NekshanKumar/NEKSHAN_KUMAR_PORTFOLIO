import React, { useCallback, useEffect, useRef, useState } from 'react'
import {
  HiArrowPath,
  HiBackward,
  HiForward,
  HiMicrophone,
  HiPaperAirplane,
  HiPause,
  HiPencil,
  HiPlay,
  HiSpeakerWave,
  HiSpeakerXMark,
  HiXMark,
} from 'react-icons/hi2'
import { useChat } from '../chat/ChatContext'
import { useNarrator, toLines } from '../chat/useNarrator'
import { TOUR, ANSWER_SPOTS, isTourRequest, steerFrom } from '../../data/tour'
import { answerClip, answerId, tourClip } from '../../data/voice'
import { revealThrough } from '../common/Reveal'
import { useListener } from './useListener'
import './companion.css'

const COPY = {
  en: {
    type: '> ask me anything',
    listening: 'I’m listening…',
    thinking: 'Let me think…',
    free: 'Ask me anything, or say “start again”.',
    paused: 'Paused. Ask me something, or say “continue”.',
    blocked: 'I can’t hear you: the microphone is blocked. Use the pencil to type.',
    deaf: 'This browser can’t hear speech. Use the pencil to type.',
  },
  hi: {
    type: '> कुछ भी पूछिए',
    listening: 'सुन रहा हूँ…',
    thinking: 'सोचता हूँ…',
    free: 'कुछ भी पूछिए, या कहिए “फिर से शुरू करो”।',
    paused: 'रुका हूँ। कुछ पूछिए, या कहिए “जारी रखो”।',
    blocked: 'आपकी आवाज़ नहीं आ रही: microphone blocked है। Pencil से लिखिए।',
    deaf: 'ये browser आवाज़ नहीं सुन सकता। Pencil से लिखिए।',
  },
}

const START = { stop: 0, line: 0, time: 0 }
const BEAT_MS = 650 // between stops
const RESUME_MS = 2600 // after an answer, before the tour carries on
const PATIENCE_MS = 4000 // how long he waits when someone starts and trails off

const loadStage = () => import('./Stage')
/** Fetches the 3D code early, so he is ready by the time he's asked for. */
export const warmUp = () => { loadStage().catch(() => {}) }

const canRender = () => {
  try {
    return Boolean(document.createElement('canvas').getContext('webgl2'))
  } catch {
    return false
  }
}

/** Scrolls an element clear of the subtitles and controls. */
const bringIntoView = (el, whole) => {
  revealThrough(el)
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const box = el.getBoundingClientRect()
  const view = window.innerHeight * (window.innerWidth <= 860 ? 0.52 : 0.86)
  const gap = whole ? 0 : Math.max(28, (view - box.height) / 2)
  window.scrollTo({ top: box.top + window.scrollY - gap, behavior: reduced ? 'auto' : 'smooth' })
}

/**
 * Nekshan's AI version, out on the page: he walks you round, points at things,
 * and stops to listen the moment you speak.
 *
 * phase: arriving | touring | paused | listening | thinking | answering |
 *        answered | free | leaving
 */
const Companion = ({ from, lang, onLangChange, onClose }) => {
  const { askBot, loadBot } = useChat()
  const { speaking, play, pause, words, saying } = useNarrator()
  const short = lang === 'hi-IN' ? 'hi' : 'en'
  const copy = COPY[short]

  const [phase, setPhase] = useState('arriving')
  const [stopAt, setStopAt] = useState(0)
  const [line, setLine] = useState('')
  const [heard, setHeard] = useState('')
  const [muted, setMuted] = useState(false)
  const [typing, setTyping] = useState(false)
  const [question, setQuestion] = useState('')
  const [micOn, setMicOn] = useState(true)

  const canvas = useRef(null)
  const stage = useRef(null)
  const phaseRef = useRef(phase)
  const at = useRef(START) // where the tour picks up from
  const onTour = useRef(true) // false once it's over and we're just talking
  const beat = useRef(0)
  const wait = useRef(0)
  const askId = useRef(0) // drops an answer the visitor has moved on from
  const input = useRef(null)

  const go = useCallback((next) => {
    phaseRef.current = next
    setPhase(next)
  }, [])

  const show = useCallback((el, whole) => {
    if (!el) return
    bringIntoView(el, whole)
    if (stage.current) stage.current.present(whole ? null : el)
  }, [])

  useEffect(() => {
    loadBot()
  }, [loadBot])

  const tourFrom = useCallback(
    (place, { language = lang, silent = muted } = {}) => {
      clearTimeout(beat.current)
      clearTimeout(wait.current)
      askId.current += 1
      at.current = place
      onTour.current = true
      const stop = TOUR[place.stop]
      const key = language === 'hi-IN' ? 'hi' : 'en'
      go('touring')
      setHeard('')
      setStopAt(place.stop)
      play({
        lines: stop.lines.map((l) => l[key]),
        clip: tourClip(stop.id, language),
        lang: language,
        muted: silent,
        from: place,
        onLine: (i) => {
          at.current = { stop: place.stop, line: i, time: 0 }
          setLine(stop.lines[i][key])
          const { target } = stop.lines[i]
          const el = target && document.querySelector(target)
          show(el || document.getElementById(stop.id), !el)
        },
        onEnd: () => {
          if (place.stop === TOUR.length - 1) {
            onTour.current = false
            at.current = START
            go('free')
            return
          }
          const next = { stop: place.stop + 1, line: 0, time: 0 }
          at.current = next
          beat.current = setTimeout(() => tourFrom(next, { language, silent }), BEAT_MS)
        },
      })
    },
    [play, lang, muted, go, show]
  )
  const latest = useRef(tourFrom)
  latest.current = tourFrom

  /* He jumps out of the button that called him, then starts. */
  useEffect(() => {
    let gone = false
    const begin = () => { if (!gone) latest.current(START) }
    if (!canRender()) {
      begin()
      return () => { gone = true }
    }
    loadStage()
      .then(async ({ Stage }) => {
        if (gone) return
        const s = new Stage(canvas.current)
        stage.current = s
        await s.load()
        if (gone) return
        await s.enter(from.x, from.y)
        begin()
      })
      .catch((err) => {
        // No 3D is no reason not to give the tour.
        console.error('[NIKS AI] avatar failed to load', err)
        begin()
      })
    return () => {
      gone = true
      clearTimeout(beat.current)
      clearTimeout(wait.current)
      if (stage.current) stage.current.dispose()
      stage.current = null
    }
  }, [from])

  // The nav steps aside for his controls.
  useEffect(() => {
    document.body.classList.add('has-companion')
    return () => document.body.classList.remove('has-companion')
  }, [])

  // Tell his body what he's doing.
  useEffect(() => {
    const s = stage.current
    if (!s) return
    s.words = words
    if (phase === 'listening' || phase === 'thinking') s.setMood(phase)
    else s.setMood((phase === 'touring' || phase === 'answering') && speaking ? 'talking' : 'idle')
  }, [phase, speaking, words])

  /** Stops talking, remembering the place if the tour was what was playing. */
  const hush = useCallback(() => {
    clearTimeout(beat.current)
    clearTimeout(wait.current)
    const { time } = pause()
    if (phaseRef.current === 'touring') at.current = { ...at.current, time }
  }, [pause])

  const hold = useCallback(() => {
    hush()
    go('paused')
  }, [hush, go])

  const carryOn = useCallback(() => {
    if (onTour.current) tourFrom(at.current)
    else go('free')
  }, [tourFrom, go])

  const jump = useCallback(
    (step) => tourFrom({ stop: Math.min(Math.max(at.current.stop + step, 0), TOUR.length - 1), line: 0, time: 0 }),
    [tourFrom]
  )

  const close = useCallback(async () => {
    hush()
    askId.current += 1
    setMicOn(false)
    go('leaving')
    const s = stage.current
    if (s && s.running) await s.leave()
    onClose()
  }, [hush, go, onClose])

  const submit = useCallback(
    async (text) => {
      const said = text.trim()
      if (!said) return
      setQuestion('')
      setHeard(said)

      const steer = steerFrom(said)
      if (steer === 'next') jump(1)
      else if (steer === 'back') jump(-1)
      else if (steer === 'resume') carryOn()
      else if (steer === 'restart' || isTourRequest(said)) tourFrom(START)
      else if (steer === 'pause') hold()
      else if (steer === 'close') close()
      else {
        hush()
        askId.current += 1
        const id = askId.current
        go('thinking')
        const [reply] = await Promise.all([askBot(said, short), new Promise((ok) => { setTimeout(ok, 450) })])
        if (askId.current !== id) return
        const spot = ANSWER_SPOTS[answerId(reply)]
        const el = spot && document.querySelector(spot)
        if (el) show(el, false)
        const lines = toLines(reply)
        go('answering')
        play({
          lines,
          clip: answerClip(reply),
          lang: /[ऀ-ॿ]/.test(reply) ? 'hi-IN' : 'en-US',
          muted,
          onLine: (i) => setLine(lines[i]),
          onEnd: () => {
            go('answered')
            wait.current = setTimeout(carryOn, onTour.current ? RESUME_MS : 0)
          },
        })
      }
    },
    [askBot, carryOn, close, go, hold, hush, jump, muted, play, short, show, tourFrom]
  )

  /* Someone is talking: stop, and turn to them. */
  const attend = useCallback(() => {
    if (/arriving|leaving/.test(phaseRef.current)) return
    if (phaseRef.current !== 'listening') {
      hush()
      askId.current += 1
      go('listening')
    }
    clearTimeout(wait.current)
    wait.current = setTimeout(carryOn, PATIENCE_MS)
  }, [hush, go, carryOn])

  const mic = useListener({
    on: micOn && phase !== 'arriving',
    lang,
    saying,
    onInterrupt: attend,
    onHear: (text) => {
      if (/arriving|leaving/.test(phaseRef.current)) return
      attend()
      setHeard(text)
    },
    onSaid: (text) => {
      if (!/arriving|leaving/.test(phaseRef.current)) submit(text)
    },
  })

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') close()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [close])

  const setSound = (silent) => {
    setMuted(silent)
    if (phase === 'touring') tourFrom({ ...at.current, time: 0 }, { silent })
    else if (phase === 'answering') {
      pause()
      go('answered')
      wait.current = setTimeout(() => latest.current(at.current), RESUME_MS)
    }
  }

  const setLanguage = (language) => {
    if (language === lang) return
    onLangChange(language)
    if (phase === 'touring') tourFrom({ ...at.current, time: 0 }, { language })
    else at.current = { ...at.current, time: 0 }
  }

  const openTyping = () => {
    if (typing) {
      setTyping(false)
      return
    }
    setTyping(true)
    if (phase === 'touring' || phase === 'answering') hold()
    setTimeout(() => input.current && input.current.focus(), 30)
  }

  let subtitle = line
  if (phase === 'listening') subtitle = heard || copy.listening
  else if (phase === 'thinking') subtitle = copy.thinking
  else if (phase === 'paused') subtitle = copy.paused
  else if (phase === 'free') subtitle = copy.free
  else if (phase === 'arriving' || phase === 'leaving') subtitle = ''
  const deaf = mic === 'blocked' ? copy.blocked : mic === 'unsupported' ? copy.deaf : ''
  const playing = phase === 'touring'

  return (
    <div className='companion' role='region' aria-label='Nekshan’s AI version, guided tour'>
      <canvas ref={canvas} className='companion_stage' aria-hidden='true' />

      <div className='companion_foot'>
        {subtitle && (
          <p className={phase === 'listening' ? 'companion_words is-you' : 'companion_words'}>
            <span>{subtitle}</span>
          </p>
        )}
        {deaf && (phase === 'paused' || phase === 'free' || stopAt === 0) && (
          <p className='companion_words is-note'><span>{deaf}</span></p>
        )}

        {typing && (
          <form
            className='companion_type'
            onSubmit={(e) => {
              e.preventDefault()
              submit(question)
            }}
          >
            <input
              ref={input}
              type='text'
              value={question}
              maxLength={500}
              placeholder={copy.type}
              onChange={(e) => {
                setQuestion(e.target.value)
                clearTimeout(wait.current)
              }}
              aria-label='Ask a question'
            />
            <button type='submit' disabled={!question.trim()} aria-label='Send question'>
              <HiPaperAirplane />
            </button>
          </form>
        )}

        <div className='companion_bar' role='toolbar' aria-label='Tour controls'>
          <span className='companion_count'>{stopAt + 1}/{TOUR.length}</span>
          <button type='button' onClick={() => jump(-1)} disabled={phase === 'arriving' || stopAt === 0} aria-label='Previous stop'>
            <HiBackward />
          </button>
          <button
            type='button'
            onClick={() => {
              if (playing) hold()
              else if (phase === 'free') tourFrom(START)
              else tourFrom(at.current)
            }}
            disabled={phase === 'arriving'}
            aria-label={playing ? 'Pause' : phase === 'free' ? 'Start again' : 'Continue the tour'}
          >
            {playing ? <HiPause /> : phase === 'free' ? <HiArrowPath /> : <HiPlay />}
          </button>
          <button type='button' onClick={() => jump(1)} disabled={phase === 'arriving' || stopAt === TOUR.length - 1} aria-label='Next stop'>
            <HiForward />
          </button>

          <button
            type='button'
            className={mic === 'on' ? 'companion_mic is-on' : 'companion_mic'}
            onClick={() => setMicOn((v) => (mic === 'blocked' || mic === 'off' ? true : !v))}
            disabled={mic === 'unsupported'}
            aria-pressed={mic === 'on'}
            aria-label={mic === 'on' ? 'Turn the microphone off' : 'Turn the microphone on'}
          >
            <HiMicrophone />
          </button>
          <button type='button' onClick={openTyping} aria-expanded={typing} aria-label='Type a question'>
            <HiPencil />
          </button>
          <button type='button' onClick={() => setSound(!muted)} aria-label={muted ? 'Turn sound on' : 'Turn sound off'}>
            {muted ? <HiSpeakerXMark /> : <HiSpeakerWave />}
          </button>
          <button
            type='button'
            className='companion_lang'
            onClick={() => setLanguage(short === 'en' ? 'hi-IN' : 'en-US')}
            aria-label={short === 'en' ? 'Switch to Hindi' : 'Switch to English'}
          >
            {short === 'en' ? 'हिं' : 'EN'}
          </button>
          <button type='button' className='companion_close' onClick={close} aria-label='End the tour'>
            <HiXMark />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Companion
