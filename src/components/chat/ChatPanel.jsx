import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { HiXMark, HiBars3, HiChatBubbleLeftRight, HiMicrophone } from 'react-icons/hi2'
import { useChat } from './ChatContext'
import ConversationSidebar from './ConversationSidebar'
import MessageList from './MessageList'
import ChatInput from './ChatInput'
import VoiceMode from './VoiceMode'

/**
 * Two modes, one panel.
 *
 * Chat mode is text only — reading, not listening. Everything spoken lives in
 * voice mode, reached by the single "Talk to me" button in the header. Keeping
 * playback out of chat mode is deliberate: a speaker toggle sitting next to a
 * voice-mode button made it unclear which one actually started a conversation.
 */
const ChatPanel = ({ onClose }) => {
  const { activeConversation, loadBot, setLanguage } = useChat()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [mode, setMode] = useState('chat') // chat | voice
  const [lang, setLang] = useState('en-US') // 'en-US' | 'hi-IN'

  // Load the matcher quietly in the background. Questions are answerable
  // before it arrives, so this only sharpens matching — nobody waits on it.
  useEffect(() => {
    loadBot()
  }, [loadBot])

  useEffect(() => {
    setLanguage(lang === 'hi-IN' ? 'hi' : 'en')
  }, [lang, setLanguage])

  const isVoice = mode === 'voice'

  return (
    <motion.div
      className='chat_panel'
      role='dialog'
      aria-label='NIKS AI assistant'
      initial={{ opacity: 0, y: 24, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 16, scale: 0.98 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      <header className='chat_header'>
        {!isVoice && (
          <button
            type='button'
            className='chat_header-toggle'
            onClick={() => setSidebarOpen((v) => !v)}
            aria-label='Toggle conversations'
            aria-expanded={sidebarOpen}
          >
            <HiBars3 />
          </button>
        )}

        <div className='chat_header-title'>
          <span className='mono-label chat_header-brand'>
            <span className='chat_header-dot' />
            NIKS AI
          </span>
          <span className='chat_header-sub'>
            {isVoice
              ? 'Voice conversation'
              : activeConversation
                ? activeConversation.title
                : 'New conversation'}
          </span>
        </div>

        <div className='chat_lang' role='group' aria-label='Language'>
          <button
            type='button'
            className={lang === 'en-US' ? 'is-on' : ''}
            onClick={() => setLang('en-US')}
            aria-pressed={lang === 'en-US'}
          >
            EN
          </button>
          <button
            type='button'
            className={lang === 'hi-IN' ? 'is-on' : ''}
            onClick={() => setLang('hi-IN')}
            aria-pressed={lang === 'hi-IN'}
          >
            हिं
          </button>
        </div>

        <button
          type='button'
          className={isVoice ? 'chat_mode is-on' : 'chat_mode'}
          onClick={() => setMode(isVoice ? 'chat' : 'voice')}
          aria-pressed={isVoice}
          title={isVoice ? 'Back to text chat' : 'Start a spoken conversation'}
        >
          {isVoice ? <HiChatBubbleLeftRight /> : <HiMicrophone />}
          <span>{isVoice ? 'Chat' : 'Talk to me'}</span>
        </button>

        <button type='button' className='chat_header-close' onClick={onClose} aria-label='Close chat'>
          <HiXMark />
        </button>
      </header>

      {isVoice ? (
        <VoiceMode lang={lang} onExit={() => setMode('chat')} />
      ) : (
        <div className={sidebarOpen ? 'chat_body is-drawer-open' : 'chat_body'}>
          <ConversationSidebar onNavigate={() => setSidebarOpen(false)} />

          <div className='chat_main'>
            <MessageList />
            <ChatInput lang={lang} />
          </div>
        </div>
      )}
    </motion.div>
  )
}

export default ChatPanel
