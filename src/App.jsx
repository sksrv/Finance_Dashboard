import React from "react"
import "./App.css"
import { AppProvider, useApp } from "./context/AppContext.jsx"
import Navbar from "./components/Navbar.jsx"
import Dashboard from "./components/Dashboard.jsx"
import Transactions from "./components/Transactions.jsx"
import Insights from "./components/Insights.jsx"

function AppContent() {
  const { state } = useApp()
  return (
    <div className={`app ${state.darkMode ? "dark" : ""}`}>
      <Navbar />
      <main className="main-content">
        {state.activeTab === "dashboard"    && <Dashboard />}
        {state.activeTab === "transactions" && <Transactions />}
        {state.activeTab === "insights"     && <Insights />}
      </main>
    </div>
  )
}

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  )
}
