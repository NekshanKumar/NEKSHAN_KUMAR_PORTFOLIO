import React, { useEffect, useRef } from 'react'
import { useChat } from './ChatContext'
import MessageBubble from './MessageBubble'
import TypingIndicator from './TypingIndicator'
import ErrorState from './ErrorState'
import face from '../../assets/avatar/nekshan-face.webp'

const MessageList = () => {
  const { activeConversation, status, error, startTour } = useChat()
  const listRef = useRef(null)

  const messages = activeConversation ? activeConversation.messages : []
  const activeId = activeConversation ? activeConversation.id : null

  // Pin to the newest turn. Scrolling the container directly (rather than
  // scrollIntoView) keeps the page behind the fixed panel from moving.
  useEffect(() => {
    const el = listRef.current
    if (el) el.scrollTop = el.scrollHeight
  }, [messages.length, status, error, activeId])

  return (
    <div className='chat_messages' ref={listRef}>
      {messages.length === 0 && !error && (
        <div className='chat_empty'>
          <div className='chat_empty-face'>
            <img src={face} alt='' />
          </div>
          <h4>Hi, I’m Nekshan’s AI version</h4>
          <p>Ask about my experience, stack or projects, or let me show you around.</p>
          <button type='button' className='btn chat_empty-tour' onClick={startTour}>
            Walk me through it
          </button>
        </div>
      )}

      {messages.map((message) => (
        <MessageBubble key={message.id} message={message} />
      ))}

      {status === 'thinking' && <TypingIndicator />}
      <ErrorState />
    </div>
  )
}

export default MessageList
