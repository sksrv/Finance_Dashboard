import React from "react"
import { TrendingUp, TrendingDown, AlertCircle, Award, Target } from "lucide-react"
import { useApp } from "../context/AppContext.jsx"
import { getCategoryBreakdown, monthlyData } from "../data/mockData.js"
import { getSummary, formatCurrency } from "../utils/helpers.js"

export default function Insights() {
  const { state } = useApp()
  const { income, expenses, balance } = getSummary(state.transactions)
  const categoryData = getCategoryBreakdown(state.transactions)
  const topCategory  = categoryData[0]
  const savingsRate  = income > 0 ? ((balance / income) * 100).toFixed(1) : 0

  const latest       = monthlyData[monthlyData.length - 1]
  const prev         = monthlyData[monthlyData.length - 2]
  const expenseChange = prev ? (((latest.expenses - prev.expenses) / prev.expenses) * 100).toFixed(1) : 0

  const insights = [
    {
      icon:   Award,
      color:  "#6366f1",
      title:  "Top Spending Category",
      value:  topCategory ? topCategory.name : "N/A",
      detail: topCategory ? `${formatCurrency(topCategory.value)} spent total` : "",
    },
    {
      icon:   Target,
      color:  "#22c55e",
      title:  "Savings Rate",
      value:  `${savingsRate}%`,
      detail: savingsRate >= 20 ? "Great job! Above 20% target" : "Try to save at least 20% of income",
    },
    {
      icon:   expenseChange >= 0 ? TrendingUp : TrendingDown,
      color:  expenseChange >= 0 ? "#f43f5e" : "#22c55e",
      title:  "Expense Change (vs last month)",
      value:  `${expenseChange >= 0 ? "+" : ""}${expenseChange}%`,
      detail: expenseChange >= 0 ? "Spending went up this month" : "Spending went down — well done!",
    },
    {
      icon:   AlertCircle,
      color:  "#f59e0b",
      title:  "Balance Status",
      value:  balance >= 0 ? "Positive" : "Negative",
      detail: balance >= 0 ? `You have ${formatCurrency(balance)} saved` : "Expenses exceed income",
    },
  ]

  return (
    <div className="page">
      <div className="page-header">
        <h2 className="page-title">Insights</h2>
      </div>

      <div className="insights-grid">
        {insights.map((item) => {
          const Icon = item.icon
          return (
            <div className="insight-card" key={item.title}>
              <div className="insight-icon" style={{ background: item.color + "18", color: item.color }}>
                <Icon size={20} />
              </div>
              <div className="insight-body">
                <p className="insight-title">{item.title}</p>
                <p className="insight-value" style={{ color: item.color }}>{item.value}</p>
                <p className="insight-detail">{item.detail}</p>
              </div>
            </div>
          )
        })}
      </div>

      <div className="breakdown-section">
        <h3 className="section-title">Spending Breakdown</h3>
        <div className="breakdown-list">
          {categoryData.map((cat) => {
            const pct = expenses > 0 ? ((cat.value / expenses) * 100).toFixed(1) : 0
            return (
              <div key={cat.name} className="breakdown-row">
                <span className="breakdown-name">{cat.name}</span>
                <div className="breakdown-bar-wrap">
                  <div className="breakdown-bar" style={{ width: `${pct}%`, background: "#6366f1" }} />
                </div>
                <span className="breakdown-pct">{pct}%</span>
                <span className="breakdown-amount">{formatCurrency(cat.value)}</span>
              </div>
            )
          })}
        </div>
      </div>

      <div className="monthly-compare">
        <h3 className="section-title">Monthly Comparison</h3>
        <div className="compare-grid">
          {monthlyData.map((m) => (
            <div className="compare-card" key={m.month}>
              <p className="compare-month">{m.month} 2024</p>
              <div className="compare-row"><span className="income-dot" /><span>Income</span><strong className="income-text">{formatCurrency(m.income)}</strong></div>
              <div className="compare-row"><span className="expense-dot" /><span>Expenses</span><strong className="expense-text">{formatCurrency(m.expenses)}</strong></div>
              <div className="compare-row"><span className="balance-dot" /><span>Balance</span><strong className="balance-text">{formatCurrency(m.balance)}</strong></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
