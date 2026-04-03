import React from "react"
import SummaryCards from "./SummaryCards.jsx"
import { BalanceTrendChart, IncomeExpenseChart, SpendingPieChart } from "./Charts.jsx"
import { useApp } from "../context/AppContext.jsx"
import { formatCurrency, formatDate } from "../utils/helpers.js"
import { CATEGORY_COLORS } from "../data/mockData.js"

export default function Dashboard() {
  const { state } = useApp()
  const recent = [...state.transactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5)

  return (
    <div className="page">
      <div className="page-header">
        <h2 className="page-title">Overview</h2>
        <span className="page-subtitle">Your financial snapshot</span>
      </div>

      <SummaryCards />

      <div className="charts-grid">
        <BalanceTrendChart />
        <IncomeExpenseChart />
        <SpendingPieChart />
      </div>

      <div className="recent-section">
        <h3 className="section-title">Recent Activity</h3>
        <div className="recent-list">
          {recent.length === 0 ? (
            <p className="empty-text">No transactions yet.</p>
          ) : (
            recent.map((t) => (
              <div key={t.id} className="recent-item">
                <div className="recent-dot" style={{ background: CATEGORY_COLORS[t.category] || "#94a3b8" }} />
                <div className="recent-info">
                  <span className="recent-desc">{t.description}</span>
                  <span className="recent-meta">{t.category} · {formatDate(t.date)}</span>
                </div>
                <span className={`recent-amount ${t.type}`}>
                  {t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
