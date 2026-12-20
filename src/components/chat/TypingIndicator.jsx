import React from 'react'

const TypingIndicator = () => (
  <div className='chat_msg is-assistant'>
    <span className='chat_msg-role mono-label'>NIKS AI</span>
    <div className='chat_typing' role='status' aria-label='Thinking'>
      <span />
      <span />
      <span />
    </div>
  </div>
)

export default TypingIndicator
