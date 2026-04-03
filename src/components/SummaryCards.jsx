import React from "react"
import { Wallet, TrendingUp, TrendingDown } from "lucide-react"
import { useApp } from "../context/AppContext.jsx"
import { getSummary, formatCurrency } from "../utils/helpers.js"

export default function SummaryCards() {
  const { state } = useApp()
  const { income, expenses, balance } = getSummary(state.transactions)

  const cards = [
    { label: "Total Balance", value: formatCurrency(balance), icon: Wallet,      color: "card-blue",  sub: "Net savings"  },
    { label: "Total Income",  value: formatCurrency(income),  icon: TrendingUp,   color: "card-green", sub: "All time"     },
    { label: "Total Expenses",value: formatCurrency(expenses),icon: TrendingDown, color: "card-red",   sub: "All time"     },
  ]

  return (
    <div className="summary-grid">
      {cards.map((card) => {
        const Icon = card.icon
        return (
          <div key={card.label} className={`summary-card ${card.color}`}>
            <div className="card-header">
              <span className="card-label">{card.label}</span>
              <div className="card-icon-wrap"><Icon size={18} /></div>
            </div>
            <div className="card-value">{card.value}</div>
            <div className="card-sub">{card.sub}</div>
          </div>
        )
      })}
    </div>
  )
}
