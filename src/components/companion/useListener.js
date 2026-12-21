import { useCallback, useEffect, useRef, useState } from 'react'

const getRecognition = () => window.SpeechRecognition || window.webkitSpeechRecognition || null

const tokens = (s) =>
  s.toLowerCase().replace(/[^\p{L}\p{N}\p{M}\s]/gu, ' ').split(/\s+/).filter(Boolean)

/** How many words of `a` turn up in `b` in the same order. */
const shared = (a, b) => {
  let row = new Array(b.length + 1).fill(0)
  a.forEach((x) => {
    const next = [0]
    b.forEach((y, j) => next.push(x === y ? row[j] + 1 : Math.max(row[j + 1], next[j])))
    row = next
  })
  return row[b.length]
}

/**
 * What the visitor said, with his own voice taken out. With speakers on, the
 * microphone hears him too, so words that follow what he is saying are dropped.
 */
export const withoutEcho = (heard, saying) => {
  const words = heard.trim().split(/\s+/).filter((w) => tokens(w).length)
  const h = words.map((w) => tokens(w)[0])
  const s = tokens(saying || '')
  if (!s.length || !h.length) return words.join(' ')
  if (h.length === 1) return s.includes(h[0]) ? '' : words[0]
  if (shared(h, s) / h.length >= 0.7) return ''
  // His words first, then theirs: "...the frontend team | what is reme"
  for (let k = h.length - 1; k >= 2; k -= 1) {
    if (shared(h.slice(0, k), s) / k >= 0.8) return words.slice(k).join(' ')
  }
  return words.join(' ')
}

/* One word is enough to stop him, if it's one of these. Otherwise it takes two,
 * so a cough doesn't. */
const STOPPERS = /^(stop|wait|pause|hey|hello|hi|excuse|sorry|question|no|ok|okay|next|रुको|रुकिए|सुनो|सुनिए|ruko|suno|bas|बस|अगला)$/iu

/**
 * Keeps the microphone open for as long as `on` is true.
 *   saying       — ref to the words he is speaking right now, or ''
 *   onInterrupt  — the visitor has started talking
 *   onHear       — words so far
 *   onSaid       — a finished sentence
 *
 * state: off | on | blocked | unsupported
 */
export const useListener = ({ on, lang, saying, onInterrupt, onHear, onSaid }) => {
  const [state, setState] = useState(() => (getRecognition() ? 'off' : 'unsupported'))
  const live = useRef({})
  live.current = { onInterrupt, onHear, onSaid }
  const recognition = useRef(null)
  const wanted = useRef(false)

  const start = useCallback(() => {
    if (!recognition.current || !wanted.current) return
    try {
      recognition.current.start()
    } catch {
      /* already running */
    }
  }, [])

  useEffect(() => {
    const Recognition = getRecognition()
    if (!on || !Recognition) return undefined
    const r = new Recognition()
    r.lang = lang
    r.continuous = true
    r.interimResults = true
    recognition.current = r
    wanted.current = true
    let quick = 0
    let began = 0
    let again = 0

    r.onstart = () => {
      began = Date.now()
      setState('on')
    }
    r.onresult = (event) => {
      let heard = ''
      let done = false
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        heard += ` ${event.results[i][0].transcript}`
        done = event.results[i].isFinal
      }
      const said = withoutEcho(heard, saying.current)
      if (!said) return
      const n = said.split(/\s+/).length
      if (saying.current && (n >= 2 || STOPPERS.test(tokens(said)[0]) || done)) live.current.onInterrupt()
      else if (saying.current) return
      live.current.onHear(said)
      if (done) live.current.onSaid(said)
    }
    r.onerror = ({ error }) => {
      if (error === 'not-allowed' || error === 'service-not-allowed' || error === 'audio-capture') {
        wanted.current = false
        setState('blocked')
      }
    }
    // The browser hangs up after a silence; pick straight back up.
    r.onend = () => {
      if (!wanted.current) return
      quick = Date.now() - began < 700 ? quick + 1 : 0
      if (quick > 5) {
        wanted.current = false
        setState('off')
        return
      }
      again = setTimeout(start, 120 + quick * 500)
    }
    start()

    return () => {
      wanted.current = false
      clearTimeout(again)
      r.onstart = null
      r.onresult = null
      r.onerror = null
      r.onend = null
      r.abort()
      recognition.current = null
      setState('off')
    }
  }, [on, lang, saying, start])

  return state
}
