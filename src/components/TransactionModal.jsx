import React, { useState, useEffect } from "react"
import { X } from "lucide-react"
import { useApp } from "../context/AppContext.jsx"
import { CATEGORIES } from "../data/mockData.js"

const emptyForm = {
  date:        new Date().toISOString().split("T")[0],
  description: "",
  amount:      "",
  category:    "Food",
  type:        "expense",
}

export default function TransactionModal({ transaction, onClose }) {
  const { dispatch } = useApp()
  const [form, setForm]   = useState(emptyForm)
  const [error, setError] = useState("")

  useEffect(() => {
    if (transaction) setForm({ ...transaction, amount: String(transaction.amount) })
  }, [transaction])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: value,
      ...(name === "type" && value === "income" ? { category: "Income" } : {}),
    }))
  }

  const handleSubmit = () => {
    if (!form.description.trim())                          return setError("Description is required")
    if (!form.amount || isNaN(form.amount) || +form.amount <= 0) return setError("Enter a valid amount")
    const data = { ...form, amount: Number(form.amount) }
    dispatch({ type: transaction ? "EDIT_TRANSACTION" : "ADD_TRANSACTION", payload: transaction ? data : { ...data, id: Date.now() } })
    onClose()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{transaction ? "Edit Transaction" : "Add Transaction"}</h3>
          <button className="icon-btn" onClick={onClose}><X size={18} /></button>
        </div>

        <div className="modal-body">
          {error && <div className="error-msg">{error}</div>}

          <label className="form-label">Type</label>
          <div className="type-toggle">
            {["expense", "income"].map((t) => (
              <button
                key={t}
                className={`type-btn ${form.type === t ? "active-" + t : ""}`}
                onClick={() => handleChange({ target: { name: "type", value: t } })}
              >
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>

          <label className="form-label">Description</label>
          <input className="form-input" name="description" value={form.description} onChange={handleChange} placeholder="e.g. Grocery run" />

          <label className="form-label">Amount (₹)</label>
          <input className="form-input" name="amount" type="number" value={form.amount} onChange={handleChange} placeholder="0" />

          <label className="form-label">Category</label>
          <select className="form-input" name="category" value={form.category} onChange={handleChange}>
            {form.type === "income"
              ? <option value="Income">Income</option>
              : CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)
            }
          </select>

          <label className="form-label">Date</label>
          <input className="form-input" name="date" type="date" value={form.date} onChange={handleChange} />
        </div>

        <div className="modal-footer">
          <button className="btn-secondary" onClick={onClose}>Cancel</button>
          <button className="btn-primary"   onClick={handleSubmit}>{transaction ? "Save Changes" : "Add Transaction"}</button>
        </div>
      </div>
    </div>
  )
}
