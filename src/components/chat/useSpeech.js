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

/** Text-to-speech wrapper around window.speechSynthesis. */
export const useSpeechSynthesis = () => {
  const [speaking, setSpeaking] = useState(false)

  const supported =
    typeof window !== 'undefined' && 'speechSynthesis' in window

  const cancel = useCallback(() => {
    if (!supported) return
    window.speechSynthesis.cancel()
    setSpeaking(false)
  }, [supported])

  const speak = useCallback(
    (text, lang = 'en-US') => {
      if (!supported) return
      const clean = toSpeakableText(text)
      if (!clean) return

      window.speechSynthesis.cancel()

      const utterance = new window.SpeechSynthesisUtterance(clean)
      utterance.lang = lang

      // Hindi needs an explicitly matched voice — browsers default to the
      // system locale and would otherwise read Devanagari with an English voice.
      const base = lang.split('-')[0]
      const voices = window.speechSynthesis.getVoices() || []
      const match =
        voices.find((v) => v.lang === lang) ||
        voices.find((v) => v.lang && v.lang.split('-')[0] === base)
      if (match) utterance.voice = match

      utterance.rate = 1.02
      utterance.pitch = 1
      utterance.onend = () => setSpeaking(false)
      utterance.onerror = () => setSpeaking(false)

      setSpeaking(true)
      window.speechSynthesis.speak(utterance)
    },
    [supported]
  )

  // Chrome populates getVoices() asynchronously; touch it early (and on
  // 'voiceschanged') so a Hindi voice is available by the first utterance.
  useEffect(() => {
    if (!supported) return undefined
    const prime = () => window.speechSynthesis.getVoices()
    prime()
    window.speechSynthesis.addEventListener('voiceschanged', prime)
    return () => window.speechSynthesis.removeEventListener('voiceschanged', prime)
  }, [supported])

  // Never leave a voice talking after the widget unmounts.
  useEffect(() => cancel, [cancel])

  return { supported, speaking, speak, cancel }
}
