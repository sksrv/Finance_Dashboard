import React, { useState } from "react"
import { Search, Plus, Edit2, Trash2, Download, ChevronUp, ChevronDown } from "lucide-react"
import { useApp } from "../context/AppContext.jsx"
import { getFilteredTransactions, formatCurrency, formatDate, exportCSV } from "../utils/helpers.js"
import { CATEGORIES, CATEGORY_COLORS } from "../data/mockData.js"
import TransactionModal from "./TransactionModal.jsx"

export default function Transactions() {
  const { state, dispatch } = useApp()
  const { transactions, filter, sortBy, role } = state
  const [modalOpen, setModalOpen] = useState(false)
  const [editItem,  setEditItem]  = useState(null)

  const isAdmin  = role === "admin"
  const filtered = getFilteredTransactions(transactions, filter, sortBy)
  const setFilter = (updates) => dispatch({ type: "SET_FILTER", payload: updates })

  const handleDelete = (id) => {
    if (window.confirm("Delete this transaction?")) dispatch({ type: "DELETE_TRANSACTION", payload: id })
  }

  const openEdit = (t) => { setEditItem(t); setModalOpen(true) }
  const openAdd  = ()  => { setEditItem(null); setModalOpen(true) }

  const toggleSort = (field) => {
    const [cur, dir] = sortBy.split("-")
    dispatch({ type: "SET_SORT", payload: cur === field ? `${field}-${dir === "desc" ? "asc" : "desc"}` : `${field}-desc` })
  }

  const SortIcon = ({ field }) => {
    if (!sortBy.startsWith(field)) return null
    return sortBy.endsWith("asc") ? <ChevronUp size={14} /> : <ChevronDown size={14} />
  }

  return (
    <div className="page">
      <div className="page-header">
        <h2 className="page-title">Transactions</h2>
        <div className="header-actions">
          <button className="btn-secondary" onClick={() => exportCSV(filtered)}>
            <Download size={14} /> Export CSV
          </button>
          {isAdmin && (
            <button className="btn-primary" onClick={openAdd}>
              <Plus size={14} /> Add
            </button>
          )}
        </div>
      </div>

      <div className="filters-row">
        <div className="search-wrap">
          <Search size={15} className="search-icon" />
          <input
            className="search-input"
            placeholder="Search transactions..."
            value={filter.search}
            onChange={(e) => setFilter({ search: e.target.value })}
          />
        </div>
        <select className="filter-select" value={filter.type} onChange={(e) => setFilter({ type: e.target.value })}>
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select className="filter-select" value={filter.category} onChange={(e) => setFilter({ category: e.target.value })}>
          <option value="all">All Categories</option>
          {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
          <option value="Income">Income</option>
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="empty-state"><p>No transactions found.</p></div>
      ) : (
        <div className="table-wrap">
          <table className="tx-table">
            <thead>
              <tr>
                <th className="sortable" onClick={() => toggleSort("date")}>Date <SortIcon field="date" /></th>
                <th>Description</th>
                <th>Category</th>
                <th>Type</th>
                <th className="sortable right-align" onClick={() => toggleSort("amount")}>Amount <SortIcon field="amount" /></th>
                {isAdmin && <th className="right-align">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {filtered.map((t) => (
                <tr key={t.id} className="tx-row">
                  <td className="date-cell">{formatDate(t.date)}</td>
                  <td className="desc-cell">{t.description}</td>
                  <td>
                    <span className="category-badge" style={{ background: (CATEGORY_COLORS[t.category] || "#94a3b8") + "22", color: CATEGORY_COLORS[t.category] || "#94a3b8" }}>
                      {t.category}
                    </span>
                  </td>
                  <td><span className={`type-badge ${t.type}`}>{t.type}</span></td>
                  <td className={`amount-cell ${t.type}`}>{t.type === "income" ? "+" : "-"}{formatCurrency(t.amount)}</td>
                  {isAdmin && (
                    <td className="actions-cell">
                      <button className="icon-btn small"        onClick={() => openEdit(t)}><Edit2  size={13} /></button>
                      <button className="icon-btn small danger" onClick={() => handleDelete(t.id)}><Trash2 size={13} /></button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="tx-count">{filtered.length} transactions</div>

      {modalOpen && <TransactionModal transaction={editItem} onClose={() => setModalOpen(false)} />}
    </div>
  )
}
