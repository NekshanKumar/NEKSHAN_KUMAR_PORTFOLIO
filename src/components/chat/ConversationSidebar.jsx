import React, { useState } from 'react'
import { HiPlus, HiPencil, HiTrash, HiCheck, HiXMark } from 'react-icons/hi2'
import { useChat } from './ChatContext'

const relativeTime = (ts) => {
  const mins = Math.round((Date.now() - ts) / 60000)
  if (mins < 1) return 'just now'
  if (mins < 60) return `${mins}m ago`
  const hours = Math.round(mins / 60)
  if (hours < 24) return `${hours}h ago`
  return `${Math.round(hours / 24)}d ago`
}

const ConversationSidebar = ({ onNavigate }) => {
  const {
    conversations,
    activeId,
    newConversation,
    selectConversation,
    renameConversation,
    deleteConversation,
    clearHistory,
  } = useChat()

  const [editingId, setEditingId] = useState(null)
  const [draft, setDraft] = useState('')
  const [confirmId, setConfirmId] = useState(null)
  const [confirmClear, setConfirmClear] = useState(false)

  const startRename = (conversation) => {
    setConfirmId(null)
    setEditingId(conversation.id)
    setDraft(conversation.title)
  }

  const commitRename = (id) => {
    renameConversation(id, draft.trim() || 'Untitled')
    setEditingId(null)
  }

  return (
    <aside className='chat_sidebar'>
      <button
        type='button'
        className='chat_new'
        onClick={() => {
          newConversation()
          if (onNavigate) onNavigate()
        }}
      >
        <HiPlus /> New conversation
      </button>

      <div className='chat_threads'>
        {conversations.length === 0 && (
          <p className='chat_threads-empty'>No saved conversations yet.</p>
        )}

        {conversations.map((conversation) => {
          const isActive = conversation.id === activeId

          if (editingId === conversation.id) {
            return (
              <div className='chat_thread is-editing' key={conversation.id}>
                <input
                  autoFocus
                  value={draft}
                  maxLength={60}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') commitRename(conversation.id)
                    if (e.key === 'Escape') setEditingId(null)
                  }}
                  aria-label='Conversation title'
                />
                <div className='chat_thread-actions'>
                  <button type='button' onClick={() => commitRename(conversation.id)} aria-label='Save title'>
                    <HiCheck />
                  </button>
                  <button type='button' onClick={() => setEditingId(null)} aria-label='Cancel rename'>
                    <HiXMark />
                  </button>
                </div>
              </div>
            )
          }

          if (confirmId === conversation.id) {
            return (
              <div className='chat_thread is-confirming' key={conversation.id}>
                <span className='chat_thread-confirm'>Delete this thread?</span>
                <div className='chat_thread-actions'>
                  <button
                    type='button'
                    className='is-danger'
                    onClick={() => {
                      deleteConversation(conversation.id)
                      setConfirmId(null)
                    }}
                    aria-label='Confirm delete'
                  >
                    <HiCheck />
                  </button>
                  <button type='button' onClick={() => setConfirmId(null)} aria-label='Cancel delete'>
                    <HiXMark />
                  </button>
                </div>
              </div>
            )
          }

          return (
            <div
              className={isActive ? 'chat_thread is-active' : 'chat_thread'}
              key={conversation.id}
            >
              <button
                type='button'
                className='chat_thread-open'
                onClick={() => {
                  selectConversation(conversation.id)
                  if (onNavigate) onNavigate()
                }}
              >
                <span className='chat_thread-title'>{conversation.title}</span>
                <span className='chat_thread-time'>{relativeTime(conversation.updatedAt)}</span>
              </button>

              <div className='chat_thread-actions'>
                <button type='button' onClick={() => startRename(conversation)} aria-label='Rename conversation'>
                  <HiPencil />
                </button>
                <button
                  type='button'
                  onClick={() => {
                    setEditingId(null)
                    setConfirmId(conversation.id)
                  }}
                  aria-label='Delete conversation'
                >
                  <HiTrash />
                </button>
              </div>
            </div>
          )
        })}
      </div>

      {conversations.length > 0 && (
        <div className='chat_sidebar-foot'>
          {confirmClear ? (
            <div className='chat_clear-confirm'>
              <span>Delete every conversation?</span>
              <div>
                <button
                  type='button'
                  className='chat_clear-yes'
                  onClick={() => {
                    setConfirmClear(false)
                    clearHistory()
                    if (onNavigate) onNavigate()
                  }}
                >
                  <HiCheck /> Clear
                </button>
                <button type='button' onClick={() => setConfirmClear(false)}>
                  <HiXMark /> Keep
                </button>
              </div>
            </div>
          ) : (
            <button
              type='button'
              className='chat_clear'
              onClick={() => setConfirmClear(true)}
            >
              <HiTrash /> Clear history
            </button>
          )}
        </div>
      )}
    </aside>
  )
}

export default ConversationSidebar
