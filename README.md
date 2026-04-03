# 💰 Finance Dashboard

A clean, interactive finance dashboard built with **React + Vite**.

---

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Opens at **http://localhost:5173**

---

## 📦 Project Structure

```
finance-dashboard/
├── index.html                      ← Vite entry HTML
├── vite.config.js                  ← Vite config
├── package.json
└── src/
    ├── main.jsx                    ← React entry point
    ├── App.jsx                     ← Root component + routing
    ├── App.css                     ← All styles + dark mode
    ├── context/
    │   └── AppContext.jsx          ← Global state (Context + useReducer)
    ├── data/
    │   └── mockData.js             ← 30 mock transactions + chart data
    ├── utils/
    │   └── helpers.js              ← Formatting, filtering, CSV export
    └── components/
        ├── Navbar.jsx              ← Nav + role switcher + dark mode toggle
        ├── Dashboard.jsx           ← Overview page
        ├── SummaryCards.jsx        ← Balance / Income / Expense cards
        ├── Charts.jsx              ← Area, Bar, Pie charts
        ├── Transactions.jsx        ← Transaction list with filters & sort
        ├── TransactionModal.jsx    ← Add / Edit modal (Admin only)
        └── Insights.jsx            ← Savings rate, breakdown, monthly compare
```

---

## ✨ Features

- **Dashboard** — Summary cards, balance trend, income vs expenses, spending pie, recent activity
- **Transactions** — Search, filter by type/category, sort by date/amount, CSV export
- **Insights** — Top category, savings rate, month-over-month change, spending breakdown
- **Role-Based UI** — Switch Viewer ↔ Admin via navbar dropdown; Admin can add/edit/delete
- **Dark Mode** — Toggle in navbar, persisted to localStorage
- **Data Persistence** — All data saved to localStorage between sessions

---

## 🛠 Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite 5 | Dev server & bundler |
| Recharts | Charts |
| Lucide React | Icons |
| CSS Variables | Theming |
| localStorage | Persistence |
