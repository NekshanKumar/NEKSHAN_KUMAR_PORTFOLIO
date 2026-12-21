import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { TOUR } from '../../data/tour'
import { KNOWLEDGE, SMALLTALK, GREETING, FALLBACK } from '../../data/knowledgeBase'
import { toLines } from '../chat/useNarrator'
import '../../index.css'
import './recorder.css'

/**
 * Where Nekshan records his own voice: http://localhost:3000/#record.
 * Development only; index.js leaves it out of the built site.
 */
const scripts = (lang) => [
  ...TOUR.map((s) => ({ name: `tour-${s.id}`, title: s.title.en, lines: s.lines.map((l) => l[lang]) })),
  ...[{ id: 'greeting', ...GREETING }, ...SMALLTALK, ...KNOWLEDGE, { id: 'fallback', ...FALLBACK }].map((e) => ({
    name: e.id,
    title: e.id.replace(/-/g, ' '),
    lines: toLines(e[lang]),
    answer: true,
  })),
]

const FORMATS = ['audio/mp4;codecs=mp4a.40.2', 'audio/mp4', 'audio/webm;codecs=opus', 'audio/webm']

const stored = (key, fallback) => sessionStorage.getItem(key) || fallback

const Recorder = () => {
  const [lang, setLang] = useState(() => stored('rec-lang', 'en'))
  const [name, setName] = useState(() => stored('rec-name', 'tour-header'))
  const [done, setDone] = useState([])
  const [state, setState] = useState('ready') // ready | recording | review | saving
  const [take, setTake] = useState(null)
  const [level, setLevel] = useState(0)
  const [problem, setProblem] = useState('')
  const recorder = useRef(null)

  const list = useMemo(() => scripts(lang), [lang])
  const at = Math.max(0, list.findIndex((s) => s.name === name))
  const script = list[at]
  const isDone = (s) => done.includes(`${lang}/${s.name}`)
  const tourLeft = list.filter((s) => !s.answer && !isDone(s)).length

  // Saving a file makes the dev server reload the page, so keep the place.
  useEffect(() => {
    sessionStorage.setItem('rec-lang', lang)
    sessionStorage.setItem('rec-name', name)
  }, [lang, name])

  useEffect(() => {
    fetch('/__voice').then((r) => r.json()).then(setDone)
      .catch(() => setProblem('Restart the site with “npm start”, then reload this page. It can’t save yet.'))
  }, [])

  const start = useCallback(async () => {
    setProblem('')
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: true, autoGainControl: true } })
      const mimeType = FORMATS.find((f) => MediaRecorder.isTypeSupported(f))
      const rec = new MediaRecorder(stream, { mimeType, audioBitsPerSecond: 80000 })
      const parts = []
      const ctx = new AudioContext()
      const meter = ctx.createAnalyser()
      ctx.createMediaStreamSource(stream).connect(meter)
      const data = new Uint8Array(meter.fftSize)
      const timer = setInterval(() => {
        meter.getByteTimeDomainData(data)
        setLevel(Math.min(1, Math.max(...data.map((v) => Math.abs(v - 128))) / 90))
      }, 60)
      rec.ondataavailable = (e) => { if (e.data.size) parts.push(e.data) }
      rec.onstop = () => {
        clearInterval(timer)
        ctx.close()
        stream.getTracks().forEach((t) => t.stop())
        const blob = new Blob(parts, { type: rec.mimeType })
        setTake({ blob, url: URL.createObjectURL(blob) })
        setLevel(0)
        setState('review')
      }
      recorder.current = rec
      rec.start()
      setState('recording')
    } catch (err) {
      setProblem(err.name === 'NotAllowedError'
        ? 'The microphone is blocked. Allow it from the icon beside the address bar, then try again.'
        : `The microphone didn’t start: ${err.message}`)
    }
  }, [])

  const forget = useCallback(() => {
    if (take) URL.revokeObjectURL(take.url)
    setTake(null)
    setState('ready')
  }, [take])

  const choose = (next) => {
    if (state === 'recording' || state === 'saving') return
    forget()
    setName(next)
  }

  const save = async () => {
    setState('saving')
    const next = list.slice(at + 1).find((s) => !isDone(s)) || script
    // Before the request: the reload can arrive first
    sessionStorage.setItem('rec-name', next.name)
    try {
      const res = await fetch(`/__voice/${lang}/${script.name}`, { method: 'POST', headers: { 'Content-Type': take.blob.type }, body: take.blob })
      if (!res.ok) throw new Error(`error ${res.status}`)
      setDone((d) => [...d, `${lang}/${script.name}`])
      forget()
      setName(next.name)
    } catch (err) {
      sessionStorage.setItem('rec-name', script.name)
      setProblem(`That didn’t save (${err.message}). Your take is still here, so try again.`)
      setState('review')
    }
  }

  const row = (s) => (
    <li key={s.name}>
      <button type='button' className={s.name === script.name ? 'is-now' : ''} onClick={() => choose(s.name)}>
        <span>{s.title}</span>
        <span className='rec_mark'>{isDone(s) ? 'recorded' : ''}</span>
      </button>
    </li>
  )

  return (
    <main className='rec'>
      <header className='rec_head'>
        <h1>Record your voice</h1>
        <p>{tourLeft ? `${tourLeft} of ${TOUR.length} tour recordings left.` : 'The whole tour is in your voice.'}</p>
        <div className='rec_lang'>
          {[['en', 'English'], ['hi', 'हिन्दी']].map(([k, label]) => (
            <button key={k} type='button' aria-pressed={lang === k} disabled={state === 'recording'} onClick={() => { forget(); setLang(k); setName('tour-header') }}>{label}</button>
          ))}
          <a href='/'>Back to the site</a>
        </div>
      </header>

      <div className='rec_body'>
        <nav className='rec_list'>
          <h2>The tour</h2>
          <ol>{list.filter((s) => !s.answer).map(row)}</ol>
          <h2>Answers, optional</h2>
          <ol>{list.filter((s) => s.answer).map(row)}</ol>
        </nav>

        <section className='rec_script'>
          <h2>{script.title}</h2>
          {script.lines.map((l) => <p key={l}>{l}</p>)}

          <div className='rec_level' aria-hidden='true'><i style={{ transform: `scaleX(${level})` }} /></div>
          <div className='rec_actions'>
            {state === 'ready' && <button type='button' className='is-main' onClick={start}>{isDone(script) ? 'Record again' : 'Record'}</button>}
            {state === 'recording' && <button type='button' className='is-main' onClick={() => recorder.current.stop()}>Stop</button>}
            {(state === 'review' || state === 'saving') && (
              <>
                {/* eslint-disable-next-line jsx-a11y/media-has-caption */}
                <audio controls src={take.url} />
                <button type='button' className='is-main' disabled={state === 'saving'} onClick={save}>{state === 'saving' ? 'Saving…' : 'Save and go on'}</button>
                <button type='button' disabled={state === 'saving'} onClick={forget}>Record again</button>
              </>
            )}
          </div>
          <p className='rec_note' role='status'>{problem || (state === 'recording' ? 'Recording. Read the lines aloud, with a short pause between them.' : 'Read it the way you’d say it to someone. A quiet room matters more than a good microphone.')}</p>
        </section>
      </div>
    </main>
  )
}

export default Recorder
