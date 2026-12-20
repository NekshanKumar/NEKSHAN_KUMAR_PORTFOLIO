import React, { useCallback, useRef, useState } from 'react'
import { HiPaperAirplane, HiMicrophone, HiStop } from 'react-icons/hi2'
import { useChat } from './ChatContext'
import { useSpeechRecognition } from './useSpeech'

const SUGGESTIONS = {
  'en-US': [
    'What companies has he worked at?',
    'What’s his tech stack?',
    'Tell me about the Protection & Mortgage CRM',
    'How do I contact him?',
  ],
  'hi-IN': [
    'उन्होंने किन कंपनियों में काम किया है?',
    'उनका tech stack क्या है?',
    'Protection & Mortgage CRM के बारे में बताइए',
    'उनसे संपर्क कैसे करें?',
  ],
}

const PLACEHOLDER = {
  'en-US': '> ask about his experience, stack, or projects',
  'hi-IN': '> उनके अनुभव, stack या projects के बारे में पूछिए',
}

const MAX_CHARS = 2000

const ChatInput = ({ lang = 'en-US' }) => {
  const { sendMessage, status, activeConversation } = useChat()
  const [value, setValue] = useState('')
  const textareaRef = useRef(null)

  // The bot answers from the first keystroke — keyword matching works before
  // the model finishes loading — so only an in-flight answer blocks input.
  const blocked = status !== 'idle'
  const isEmptyThread = !activeConversation || activeConversation.messages.length === 0

  const resize = (el) => {
    if (!el) return
    el.style.height = 'auto'
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`
  }

  const submit = useCallback(
    (text, viaVoice = false) => {
      const content = (text ?? '').trim()
      if (!content || blocked) return
      sendMessage(content, { viaVoice })
      setValue('')
      resize(textareaRef.current)
    },
    [sendMessage, blocked]
  )

  // Hands-free: a finished utterance sends itself. Otherwise it just fills
  // the box so the visitor can edit before sending.
  // Spoken questions always get a spoken answer — that's the `true` flag —
  // whether or not hands-free voice mode is switched on.
  const handleFinalSpeech = useCallback(
    (transcript) => {
      if (!transcript) return
      submit(transcript, true)
    },
    [submit]
  )

  const { supported: micSupported, listening, error: micError, start, stop } =
    useSpeechRecognition({
      onFinal: handleFinalSpeech,
      // Echo partial speech into the box so the visitor sees what was heard.
      onInterim: (text) => {
        setValue(text)
        resize(textareaRef.current)
      },
      lang,
    })

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      submit(value)
    }
  }

  return (
    <div className='chat_input-wrap'>
      {isEmptyThread && (
        <div className='chat_suggestions'>
          {(SUGGESTIONS[lang] || SUGGESTIONS['en-US']).map((s) => (
            <button key={s} type='button' onClick={() => submit(s)} disabled={blocked}>
              {s}
            </button>
          ))}
        </div>
      )}

      {listening && (
        <div className='chat_listening'>
          <span className='chat_listening-wave'>
            <span /><span /><span /><span />
          </span>
          <span className='mono-label'>Listening…</span>
        </div>
      )}

      {micError === 'not-allowed' && (
        <p className='chat_mic-error'>
          Microphone access was blocked — allow it in your browser to use voice.
        </p>
      )}

      <form
        className='chat_input'
        onSubmit={(e) => {
          e.preventDefault()
          submit(value)
        }}
      >
        <textarea
          ref={textareaRef}
          rows={1}
          value={value}
          maxLength={MAX_CHARS}
          placeholder={PLACEHOLDER[lang] || PLACEHOLDER['en-US']}
          onChange={(e) => {
            setValue(e.target.value)
            resize(e.target)
          }}
          onKeyDown={handleKeyDown}
          aria-label='Message'
        />

        {micSupported && (
          <button
            type='button'
            className={listening ? 'chat_mic is-listening' : 'chat_mic'}
            onClick={() => (listening ? stop() : start())}
            disabled={blocked}
            aria-label={listening ? 'Stop listening' : 'Speak your question'}
          >
            {listening ? <HiStop /> : <HiMicrophone />}
          </button>
        )}

        <button
          type='submit'
          disabled={blocked || value.trim() === ''}
          aria-label='Send message'
        >
          <HiPaperAirplane />
        </button>
      </form>
    </div>
  )
}

export default ChatInput
