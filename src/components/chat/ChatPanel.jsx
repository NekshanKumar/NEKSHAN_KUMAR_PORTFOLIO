import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { HiXMark, HiBars3, HiMicrophone } from 'react-icons/hi2'
import { useChat } from './ChatContext'
import ConversationSidebar from './ConversationSidebar'
import MessageList from './MessageList'
import ChatInput from './ChatInput'

/** Text chat. "Talk to me" brings Nekshan's AI version out to speak instead. */
const ChatPanel = ({ onClose, lang, onLangChange: setLang }) => {
  const { activeConversation, loadBot, setLanguage, startTour } = useChat()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  // Load the matcher quietly in the background. Questions are answerable
  // before it arrives, so this only sharpens matching — nobody waits on it.
  useEffect(() => {
    loadBot()
  }, [loadBot])

  useEffect(() => {
    setLanguage(lang === 'hi-IN' ? 'hi' : 'en')
  }, [lang, setLanguage])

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
        <button
          type='button'
          className='chat_header-toggle'
          onClick={() => setSidebarOpen((v) => !v)}
          aria-label='Toggle conversations'
          aria-expanded={sidebarOpen}
        >
          <HiBars3 />
        </button>

        <div className='chat_header-title'>
          <span className='mono-label chat_header-brand'>
            <span className='chat_header-dot' />
            NIKS AI
          </span>
          <span className='chat_header-sub'>
            {activeConversation ? activeConversation.title : 'Nekshan’s AI version'}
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
          className='chat_mode'
          onClick={startTour}
          title='Start a spoken conversation'
        >
          <HiMicrophone />
          <span>Talk to me</span>
        </button>

        <button type='button' className='chat_header-close' onClick={onClose} aria-label='Close chat'>
          <HiXMark />
        </button>
      </header>

      <div className={sidebarOpen ? 'chat_body is-drawer-open' : 'chat_body'}>
        <ConversationSidebar onNavigate={() => setSidebarOpen(false)} />

        <div className='chat_main'>
          <MessageList />
          <ChatInput lang={lang} />
        </div>
      </div>
    </motion.div>
  )
}

export default ChatPanel
