import { useCallback, useEffect, useRef, useState } from 'react'

/* Browser Web Speech API — no libraries, no backend. Chrome/Edge/Safari
 * support recognition; Firefox does not, so callers must handle `supported`. */
const getRecognition = () =>
  typeof window === 'undefined'
    ? null
    : window.SpeechRecognition || window.webkitSpeechRecognition || null

/** Markdown reads badly aloud — flatten it before handing text to the voice. */
export const toSpeakableText = (markdown) =>
  markdown
    .replace(/```[\s\S]*?```/g, ' code block ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, '')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/(\*\*|__|\*|_)/g, '')
    .replace(/^\s*[-*+]\s+/gm, '')
    .replace(/^\s*\d+\.\s+/gm, '')
    .replace(/\|/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

/**
 * Speech-to-text. `onFinal` fires once per completed utterance; `onInterim`
 * streams partial text so the input can update live while the user speaks.
 */
export const useSpeechRecognition = ({
  onFinal,
  onInterim,
  onEnd,
  lang = 'en-US',
  continuous = false,
} = {}) => {
  const [listening, setListening] = useState(false)
  const [error, setError] = useState(null)
  const recognitionRef = useRef(null)
  const finalRef = useRef(onFinal)
  const interimRef = useRef(onInterim)
  const endRef = useRef(onEnd)
  const langRef = useRef(lang)
  const continuousRef = useRef(continuous)

  finalRef.current = onFinal
  interimRef.current = onInterim
  endRef.current = onEnd
  langRef.current = lang
  continuousRef.current = continuous

  const supported = Boolean(getRecognition())

  useEffect(() => {
    const Recognition = getRecognition()
    if (!Recognition) return undefined

    const recognition = new Recognition()
    recognition.continuous = false
    recognition.interimResults = true
    recognition.lang = langRef.current

    recognition.onresult = (event) => {
      let interim = ''
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        const result = event.results[i]
        const text = result[0].transcript
        if (result.isFinal) {
          if (finalRef.current) finalRef.current(text.trim())
        } else {
          interim += text
        }
      }
      if (interim && interimRef.current) interimRef.current(interim.trim())
    }

    recognition.onerror = (event) => {
      // 'aborted' is what a deliberate stop() produces — not worth surfacing.
      if (event.error !== 'aborted') setError(event.error)
      setListening(false)
    }

    recognition.onend = () => {
      setListening(false)
      if (endRef.current) endRef.current()
    }

    recognitionRef.current = recognition

    return () => {
      recognition.onresult = null
      recognition.onerror = null
      recognition.onend = null
      try {
        recognition.abort()
      } catch {
        /* already stopped */
      }
      recognitionRef.current = null
    }
  }, [])

  const start = useCallback(() => {
    const recognition = recognitionRef.current
    if (!recognition) return
    setError(null)
    // Pick up the current language and mode each time, so the EN/हिं toggle
    // and voice mode take effect without rebuilding the recognition instance.
    recognition.lang = langRef.current
    recognition.continuous = continuousRef.current
    try {
      recognition.start()
      setListening(true)
    } catch {
      // start() throws if already running; treat as already listening.
      setListening(true)
    }
  }, [])

  const stop = useCallback(() => {
    const recognition = recognitionRef.current
    if (!recognition) return
    try {
      recognition.stop()
    } catch {
      /* not running */
    }
    setListening(false)
  }, [])

  return { supported, listening, error, start, stop }
}

// Male Indian voices, where the system has them; closest to Nekshan's own.
const PREFERRED = /prabhat|ravi|madhur|hemant|rishi/i
const MALE = /\b(male|david|mark|guy|george|daniel|alex|fred|ryan|christopher|eric|roger|steffan|andrew|brian|james|william)\b/i

/**
 * How deep to pitch a voice. Chrome's only Hindi voice is a woman's, so
 * anything not known to be a man's is brought down towards his range.
 */
export const pitchFor = (voice, lang) => {
  const name = voice ? voice.name : ''
  if (PREFERRED.test(name) || MALE.test(name)) return 1
  return voice || lang.startsWith('hi') ? 0.55 : 1
}

/**
 * The best installed voice for a language. `undefined` leaves it to the
 * browser; `null` means nothing here can speak it, so don't try. Playback
 * itself lives in useNarrator.
 */
export const pickVoice = (lang) => {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null
  const voices = window.speechSynthesis.getVoices() || []
  if (!voices.length) return undefined // Chrome fills this in a moment later
  const base = lang.split('-')[0]
  const tag = (v) => (v.lang || '').replace('_', '-')
  const usable = voices.filter((v) => tag(v).split('-')[0] === base)
  return (
    usable.find((v) => PREFERRED.test(v.name)) ||
    usable.find((v) => MALE.test(v.name)) ||
    usable.find((v) => tag(v) === `${base}-IN`) ||
    usable.find((v) => tag(v) === lang) ||
    usable[0] ||
    null
  )
}
