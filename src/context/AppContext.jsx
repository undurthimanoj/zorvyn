import React, { createContext, useContext, useReducer, useEffect } from 'react'
import { INITIAL_TRANSACTIONS } from '../data/mockData'
import { ROLES } from '../data/constants'

// ---- Initial State ----
const loadFromStorage = (key, fallback) => {
  try {
    const stored = localStorage.getItem(key)
    return stored ? JSON.parse(stored) : fallback
  } catch {
    return fallback
  }
}

const initialState = {
  transactions: loadFromStorage('finflow_transactions', INITIAL_TRANSACTIONS),
  role: loadFromStorage('finflow_role', ROLES.VIEWER),
  darkMode: loadFromStorage('finflow_dark', false),
  filters: {
    search: '',
    category: 'all',
    type: 'all',
    month: 'all',
  },
  toasts: [],
}

// ---- Reducer ----
function reducer(state, action) {
  switch (action.type) {
    case 'ADD_TRANSACTION':
      return {
        ...state,
        transactions: [action.payload, ...state.transactions],
      }

    case 'EDIT_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.map(tx =>
          tx.id === action.payload.id ? action.payload : tx
        ),
      }

    case 'DELETE_TRANSACTION':
      return {
        ...state,
        transactions: state.transactions.filter(tx => tx.id !== action.payload),
      }

    case 'SET_FILTER':
      return {
        ...state,
        filters: { ...state.filters, [action.key]: action.value },
      }

    case 'RESET_FILTERS':
      return {
        ...state,
        filters: { search: '', category: 'all', type: 'all', month: 'all' },
      }

    case 'SET_ROLE':
      return { ...state, role: action.payload }

    case 'TOGGLE_DARK_MODE':
      return { ...state, darkMode: !state.darkMode }

    case 'ADD_TOAST':
      return { ...state, toasts: [...state.toasts, action.payload] }

    case 'REMOVE_TOAST':
      return { ...state, toasts: state.toasts.filter(t => t.id !== action.payload) }

    default:
      return state
  }
}

// ---- Context ----
const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState)

  // Persist to localStorage
  useEffect(() => {
    localStorage.setItem('finflow_transactions', JSON.stringify(state.transactions))
  }, [state.transactions])

  useEffect(() => {
    localStorage.setItem('finflow_role', JSON.stringify(state.role))
  }, [state.role])

  useEffect(() => {
    localStorage.setItem('finflow_dark', JSON.stringify(state.darkMode))
    document.documentElement.setAttribute('data-theme', state.darkMode ? 'dark' : 'light')
  }, [state.darkMode])

  // Toast helper
  const addToast = (message, variant = 'info') => {
    const id = Math.random().toString(36).substr(2, 9)
    dispatch({ type: 'ADD_TOAST', payload: { id, message, variant } })
    setTimeout(() => dispatch({ type: 'REMOVE_TOAST', payload: id }), 3000)
  }

  // Action helpers
  const actions = {
    addTransaction: (tx) => {
      dispatch({ type: 'ADD_TRANSACTION', payload: { ...tx, id: Math.random().toString(36).substr(2, 9) } })
      addToast('Transaction added successfully', 'success')
    },
    editTransaction: (tx) => {
      dispatch({ type: 'EDIT_TRANSACTION', payload: tx })
      addToast('Transaction updated', 'success')
    },
    deleteTransaction: (id) => {
      dispatch({ type: 'DELETE_TRANSACTION', payload: id })
      addToast('Transaction deleted', 'info')
    },
    setFilter: (key, value) => dispatch({ type: 'SET_FILTER', key, value }),
    resetFilters: () => dispatch({ type: 'RESET_FILTERS' }),
    setRole: (role) => dispatch({ type: 'SET_ROLE', payload: role }),
    toggleDarkMode: () => dispatch({ type: 'TOGGLE_DARK_MODE' }),
    addToast,
  }

  return (
    <AppContext.Provider value={{ state, actions }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
