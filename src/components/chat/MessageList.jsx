import React, { useEffect, useRef } from 'react'
import { useChat } from './ChatContext'
import MessageBubble from './MessageBubble'
import TypingIndicator from './TypingIndicator'
import ErrorState from './ErrorState'

const MessageList = () => {
  const { activeConversation, status, error } = useChat()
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
          <span className='mono-label'>NIKS AI</span>
          <h4>Ask me anything about Nekshan</h4>
          <p>
            I answer from his actual experience, skills, and project work — roles,
            tech stack, what he built where, and how to reach him. Type, or hit the
            mic and just talk.
          </p>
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
