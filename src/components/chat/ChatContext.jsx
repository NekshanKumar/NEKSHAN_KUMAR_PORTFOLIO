import React, {
  createContext,
  useContext,
  useCallback,
  useEffect,
  useReducer,
  useRef,
} from 'react'
import { useSemanticBot, matchCommand, isHindi } from './useSemanticBot'
import { COMMANDS } from '../../data/knowledgeBase'
import { isTourRequest } from '../../data/tour'

const CLEAR_COMMAND = COMMANDS.find((c) => c.id === 'clear-history')

const STORAGE_KEY = 'portfolio_chat_v1'
const TITLE_MAX = 40

// Answers are instant once matched; a short beat makes the exchange read like
// a conversation instead of a lookup table firing back.
const REPLY_DELAY_MS = 260

const newId = () =>
  window.crypto && window.crypto.randomUUID
    ? window.crypto.randomUUID()
    : `id-${Date.now()}-${Math.random().toString(16).slice(2)}`

const titleFrom = (text) => {
  const flat = text.replace(/\s+/g, ' ').trim()
  return flat.length > TITLE_MAX ? `${flat.slice(0, TITLE_MAX).trimEnd()}…` : flat
}

const makeConversation = () => ({
  id: newId(),
  title: 'New conversation',
  messages: [],
  createdAt: Date.now(),
  updatedAt: Date.now(),
})

const initialState = {
  conversations: [],
  activeId: null,
  status: 'idle', // idle | thinking
  error: null,
  speakNext: false, // the last question arrived by voice
  hydrated: false,
}

const mapActive = (state, fn) => ({
  ...state,
  conversations: state.conversations.map((c) =>
    c.id === state.activeId ? { ...fn(c), updatedAt: Date.now() } : c
  ),
})

function reducer(state, action) {
  switch (action.type) {
    case 'HYDRATE':
      return { ...state, ...action.payload, hydrated: true }

    case 'CREATE': {
      const conversation = makeConversation()
      return {
        ...state,
        conversations: [conversation, ...state.conversations],
        activeId: conversation.id,
        error: null,
      }
    }

    case 'SET_ACTIVE':
      return { ...state, activeId: action.id, error: null }

    case 'RENAME':
      return {
        ...state,
        conversations: state.conversations.map((c) =>
          c.id === action.id ? { ...c, title: action.title || 'Untitled' } : c
        ),
      }

    case 'DELETE': {
      const conversations = state.conversations.filter((c) => c.id !== action.id)
      const activeId =
        state.activeId === action.id
          ? conversations[0]
            ? conversations[0].id
            : null
          : state.activeId
      return { ...state, conversations, activeId, error: null }
    }

    case 'ADD_USER_MESSAGE': {
      const message = {
        id: newId(),
        role: 'user',
        content: action.content,
        createdAt: Date.now(),
      }

      const base = {
        ...state,
        error: null,
        status: 'thinking',
        speakNext: Boolean(action.viaVoice),
      }

      // Starting cold: spin up a conversation so the first send always lands.
      if (!state.activeId) {
        const conversation = {
          ...makeConversation(),
          title: titleFrom(action.content),
          messages: [message],
        }
        return {
          ...base,
          conversations: [conversation, ...state.conversations],
          activeId: conversation.id,
        }
      }

      return mapActive(base, (c) => ({
        ...c,
        title: c.messages.length === 0 ? titleFrom(action.content) : c.title,
        messages: [...c.messages, message],
      }))
    }

    case 'ADD_REPLY':
      return mapActive({ ...state, status: 'idle' }, (c) => ({
        ...c,
        messages: [
          ...c.messages,
          {
            id: newId(),
            role: 'assistant',
            content: action.content,
            createdAt: Date.now(),
            done: true,
          },
        ],
      }))

    case 'CLEAR_ALL': {
      const conversation = {
        ...makeConversation(),
        title: 'New conversation',
        messages: [
          {
            id: newId(),
            role: 'assistant',
            content: action.content,
            createdAt: Date.now(),
            done: true,
          },
        ],
      }
      return {
        ...state,
        conversations: [conversation],
        activeId: conversation.id,
        status: 'idle',
        error: null,
        speakNext: Boolean(action.viaVoice),
      }
    }

    case 'SET_ERROR':
      return { ...state, status: 'idle', error: action.error }

    default:
      return state
  }
}

const ERROR_COPY = {
  match_failed: 'Something went wrong reading that. Try asking again.',
}

export const errorMessage = (code) => ERROR_COPY[code] || ERROR_COPY.match_failed

const ChatContext = createContext(null)

export const useChat = () => {
  const ctx = useContext(ChatContext)
  if (!ctx) throw new Error('useChat must be used inside ChatProvider')
  return ctx
}

export const ChatProvider = ({ children, onTour }) => {
  const [state, dispatch] = useReducer(reducer, initialState)
  const stateRef = useRef(state)
  stateRef.current = state

  const bot = useSemanticBot()
  const botRef = useRef(bot)
  botRef.current = bot

  const langRef = useRef('en')
  const onTourRef = useRef(onTour)
  onTourRef.current = onTour

  // Restore saved threads once on mount.
  useEffect(() => {
    let payload = {}
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed.conversations)) {
          payload = {
            conversations: parsed.conversations,
            activeId: parsed.activeId || parsed.conversations[0]?.id || null,
          }
        }
      }
    } catch {
      // Corrupt or unavailable storage: start clean rather than crash the widget.
    }
    dispatch({ type: 'HYDRATE', payload })
  }, [])

  // Persist after hydration so we never clobber saved data with the empty default.
  useEffect(() => {
    if (!state.hydrated) return
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ conversations: state.conversations, activeId: state.activeId })
      )
    } catch {
      // Storage full or blocked — chat still works for this session.
    }
  }, [state.conversations, state.activeId, state.hydrated])

  const respond = useCallback(async (question) => {
    const startedAt = Date.now()
    try {
      const text = await botRef.current.answer(question, langRef.current)

      // Keep the thinking beat visible even when the match is instant.
      const elapsed = Date.now() - startedAt
      if (elapsed < REPLY_DELAY_MS) {
        await new Promise((r) => setTimeout(r, REPLY_DELAY_MS - elapsed))
      }

      dispatch({ type: 'ADD_REPLY', content: text })
    } catch (err) {
      console.error('[NIKS AI] answer failed', err)
      dispatch({ type: 'SET_ERROR', error: 'match_failed' })
    }
  }, [])

  const sendMessage = useCallback(
    (text, { viaVoice = false } = {}) => {
      const content = text.trim()
      if (!content || stateRef.current.status !== 'idle') return

      if (isTourRequest(content)) {
        onTourRef.current()
        return
      }

      const command = matchCommand(content)
      if (command && command.id === 'clear-history') {
        const hi = langRef.current === 'hi' || isHindi(content)
        dispatch({
          type: 'CLEAR_ALL',
          content: hi ? command.done.hi : command.done.en,
          viaVoice,
        })
        return
      }

      dispatch({ type: 'ADD_USER_MESSAGE', content, viaVoice })
      respond(content)
    },
    [respond]
  )

  const retryLast = useCallback(() => {
    const current = stateRef.current
    const active = current.conversations.find((c) => c.id === current.activeId)
    if (!active || current.status !== 'idle') return
    const lastUser = [...active.messages].reverse().find((m) => m.role === 'user')
    if (lastUser) respond(lastUser.content)
  }, [respond])

  const setLanguage = useCallback((lang) => {
    langRef.current = lang
  }, [])

  const activeConversation =
    state.conversations.find((c) => c.id === state.activeId) || null

  const value = {
    conversations: state.conversations,
    activeConversation,
    activeId: state.activeId,
    status: state.status,
    error: state.error,
    speakNext: state.speakNext,
    botStatus: bot.status,
    loadBot: bot.load,
    askBot: bot.answer,
    startTour: onTour,
    setLanguage,
    sendMessage,
    retryLast,
    newConversation: () => dispatch({ type: 'CREATE' }),
    selectConversation: (id) => dispatch({ type: 'SET_ACTIVE', id }),
    renameConversation: (id, title) => dispatch({ type: 'RENAME', id, title }),
    deleteConversation: (id) => dispatch({ type: 'DELETE', id }),
    clearHistory: () =>
      dispatch({
        type: 'CLEAR_ALL',
        content:
          langRef.current === 'hi'
            ? CLEAR_COMMAND.done.hi
            : CLEAR_COMMAND.done.en,
      }),
  }

  return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>
}
