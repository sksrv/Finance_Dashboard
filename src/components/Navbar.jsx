import React from "react"
import { LayoutDashboard, ArrowLeftRight, Lightbulb, Sun, Moon, Shield, Eye } from "lucide-react"
import { useApp } from "../context/AppContext.jsx"

const tabs = [
  { id: "dashboard",    label: "Overview",      icon: LayoutDashboard },
  { id: "transactions", label: "Transactions",  icon: ArrowLeftRight  },
  { id: "insights",     label: "Insights",      icon: Lightbulb       },
]

export default function Navbar() {
  const { state, dispatch } = useApp()

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <span className="brand-icon">₹</span>
        <span className="brand-name">Fintrack</span>
      </div>

      <div className="navbar-tabs">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            className={`tab-btn ${state.activeTab === id ? "active" : ""}`}
            onClick={() => dispatch({ type: "SET_TAB", payload: id })}
          >
            <Icon size={16} />
            <span>{label}</span>
          </button>
        ))}
      </div>

      <div className="navbar-actions">
        <div className="role-switcher">
          {state.role === "admin" ? <Shield size={14} /> : <Eye size={14} />}
          <select
            value={state.role}
            onChange={(e) => dispatch({ type: "SET_ROLE", payload: e.target.value })}
            className="role-select"
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <button className="icon-btn" onClick={() => dispatch({ type: "TOGGLE_DARK" })} title="Toggle dark mode">
          {state.darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </nav>
  )
}
