import React from 'react'
import { HiArrowPath } from 'react-icons/hi2'
import { useChat, errorMessage } from './ChatContext'

const ErrorState = () => {
  const { error, retryLast, status } = useChat()
  if (!error) return null

  // Config/deployment problems and oversized input won't fix themselves on retry.
  const noRetry = ['missing_api_key', 'backend_unavailable', 'message_too_long']
  const canRetry = !noRetry.includes(error)

  return (
    <div className='chat_error' role='alert'>
      <p>{errorMessage(error)}</p>
      {canRetry && (
        <button type='button' onClick={retryLast} disabled={status === 'sending'}>
          <HiArrowPath /> Retry
        </button>
      )}
    </div>
  )
}

export default ErrorState
