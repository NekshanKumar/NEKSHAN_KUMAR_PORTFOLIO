import React, { useCallback, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { HiMicrophone, HiStop, HiXMark } from 'react-icons/hi2'
import { useChat } from './ChatContext'
import { useSpeechRecognition, useSpeechSynthesis, toSpeakableText } from './useSpeech'
import VoiceOrb from './VoiceOrb'

const COPY = {
  'en-US': {
    idle: 'Tap to start talking',
    listening: 'Listening…',
    thinking: 'Thinking…',
    speaking: 'Speaking — just talk to interrupt',
    hint: 'Ask about his experience, stack or projects',
    unsupported:
      'Voice needs Chrome, Edge or Safari. You can still type in chat mode.',
    blocked: 'Microphone blocked — allow mic access in your browser to talk.',
  },
  'hi-IN': {
    idle: 'बात शुरू करने के लिए टैप करें',
    listening: 'सुन रहा हूँ…',
    thinking: 'सोच रहा हूँ…',
    speaking: 'बोल रहा हूँ — टोकने के लिए बस बोलिए',
    hint: 'उनके अनुभव, stack या projects के बारे में पूछिए',
    unsupported: 'Voice के लिए Chrome, Edge या Safari चाहिए। Chat mode चलेगा।',
    blocked: 'Microphone blocked है — browser में mic access allow कीजिए।',
  },
}

/** Ignore the mic hearing the bot's own voice rather than the visitor. */
const isEcho = (heard, spoken) => {
  if (!spoken) return false
  const norm = (s) => s.toLowerCase().replace(/[^\p{L}\p{N}\s]/gu, '').trim()
  const h = norm(heard)
  const s = norm(spoken)
  return h.length > 0 && (s.includes(h) || h.includes(s.slice(0, 60)))
}

const VoiceMode = ({ lang = 'en-US', onExit }) => {
  const { sendMessage, activeConversation, status } = useChat()
  const copy = COPY[lang] || COPY['en-US']

  const [active, setActive] = useState(false)
  const [heard, setHeard] = useState('')
  const [micBlocked, setMicBlocked] = useState(false)

  const { supported: canSpeak, speaking, speak, cancel } = useSpeechSynthesis()
  const spokenRef = useRef('')
  const repliedRef = useRef(null)
  const activeRef = useRef(active)
  activeRef.current = active

  const messages = activeConversation ? activeConversation.messages : []
  const last = messages[messages.length - 1]

  const handleFinal = useCallback(
    (transcript) => {
      if (!transcript || !activeRef.current) return

      // The mic hears the speakers too — drop our own words.
      if (speaking && isEcho(transcript, spokenRef.current)) return

      // Barge-in: the visitor talked over the answer, so stop and listen.
      if (speaking) cancel()

      setHeard(transcript)
      sendMessage(transcript, { viaVoice: true })
    },
    [sendMessage, speaking, cancel]
  )

  const {
    supported: micSupported,
    listening,
    error: micError,
    start,
    stop,
  } = useSpeechRecognition({
    onFinal: handleFinal,
    onInterim: setHeard,
    // Recognition stops on its own after a pause; restart to keep the
    // conversation open-ended rather than one question at a time.
    onEnd: () => {
      if (activeRef.current) setTimeout(() => activeRef.current && start(), 250)
    },
    lang,
    continuous: true,
  })

  useEffect(() => {
    if (micError === 'not-allowed' || micError === 'service-not-allowed') {
      setMicBlocked(true)
      setActive(false)
    }
  }, [micError])

  // Speak each new answer aloud; this mode is the whole point of the orb.
  useEffect(() => {
    if (!active || !last || last.role !== 'assistant' || !last.done) return
    if (repliedRef.current === last.id) return
    repliedRef.current = last.id
    spokenRef.current = toSpeakableText(last.content)
    speak(last.content, lang)
  }, [active, last, speak, lang])

  // Leaving the mode must not leave a mic open or a voice mid-sentence.
  useEffect(
    () => () => {
      stop()
      cancel()
    },
    [stop, cancel]
  )

  const begin = () => {
    setMicBlocked(false)
    setActive(true)
    repliedRef.current = last ? last.id : null
    start()
  }

  const halt = () => {
    setActive(false)
    stop()
    cancel()
    setHeard('')
  }

  let phase = 'idle'
  if (speaking) phase = 'speaking'
  else if (status === 'thinking') phase = 'thinking'
  else if (listening) phase = 'listening'

  if (!micSupported) {
    return (
      <div className='voice_mode'>
        <div className='voice_stage is-idle'>
          <VoiceOrb state='idle' />
        </div>
        <p className='voice_status'>{copy.unsupported}</p>
        <button type='button' className='btn' onClick={onExit}>
          Back to chat
        </button>
      </div>
    )
  }

  return (
    <div className='voice_mode'>
      <button
        type='button'
        className='voice_exit'
        onClick={() => {
          halt()
          onExit()
        }}
        aria-label='Back to chat'
      >
        <HiXMark />
      </button>

      <div className={`voice_stage is-${phase}`}>
        <VoiceOrb state={phase} />
      </div>

      <motion.p
        key={phase}
        className='voice_status mono-label'
        initial={{ opacity: 0, y: 4 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25 }}
      >
        {active ? copy[phase] : copy.idle}
      </motion.p>

      <p className='voice_heard'>
        {micBlocked ? copy.blocked : heard || (active ? '' : copy.hint)}
      </p>

      {!canSpeak && active && (
        <p className='voice_note'>This browser can’t speak replies — read them in chat mode.</p>
      )}

      <button
        type='button'
        className={active ? 'voice_trigger is-active' : 'voice_trigger'}
        onClick={active ? halt : begin}
        aria-label={active ? 'Stop conversation' : 'Start talking'}
      >
        {active ? <HiStop /> : <HiMicrophone />}
      </button>
    </div>
  )
}

export default VoiceMode
