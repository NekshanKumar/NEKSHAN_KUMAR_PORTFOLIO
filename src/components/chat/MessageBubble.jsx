import React from 'react'
import { motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

/**
 * Assistant replies go through react-markdown (React elements, never raw HTML,
 * so a hostile model response can't inject markup). User text renders as-is.
 */
const MessageBubble = ({ message }) => {
  const isUser = message.role === 'user'

  return (
    <motion.div
      className={isUser ? 'chat_msg is-user' : 'chat_msg is-assistant'}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
    >
      <span className='chat_msg-role mono-label'>{isUser ? 'You' : 'NIKS AI'}</span>

      <div className='chat_msg-body'>
        {isUser ? (
          <p>{message.content}</p>
        ) : (
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{message.content}</ReactMarkdown>
        )}
      </div>
    </motion.div>
  )
}

export default MessageBubble
