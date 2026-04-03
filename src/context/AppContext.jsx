import React, { createContext, useContext, useReducer, useEffect } from "react"
import { initialTransactions } from "../data/mockData.js"

const getInitialState = () => {
  try {
    const saved = localStorage.getItem("financeData")
    if (saved) return JSON.parse(saved)
  } catch (e) {}
  return {
    transactions: initialTransactions,
    role:         "viewer",
    darkMode:     false,
    filter:       { type: "all", category: "all", search: "" },
    sortBy:       "date-desc",
    activeTab:    "dashboard",
  }
}

function reducer(state, action) {
  switch (action.type) {
    case "SET_ROLE":          return { ...state, role: action.payload }
    case "TOGGLE_DARK":       return { ...state, darkMode: !state.darkMode }
    case "SET_TAB":           return { ...state, activeTab: action.payload }
    case "SET_FILTER":        return { ...state, filter: { ...state.filter, ...action.payload } }
    case "SET_SORT":          return { ...state, sortBy: action.payload }
    case "ADD_TRANSACTION":   return { ...state, transactions: [action.payload, ...state.transactions] }
    case "EDIT_TRANSACTION":  return { ...state, transactions: state.transactions.map((t) => t.id === action.payload.id ? action.payload : t) }
    case "DELETE_TRANSACTION":return { ...state, transactions: state.transactions.filter((t) => t.id !== action.payload) }
    default: return state
  }
}

const AppContext = createContext()

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, null, getInitialState)

  useEffect(() => {
    localStorage.setItem("financeData", JSON.stringify(state))
  }, [state])

  return <AppContext.Provider value={{ state, dispatch }}>{children}</AppContext.Provider>
}

export function useApp() {
  return useContext(AppContext)
}
