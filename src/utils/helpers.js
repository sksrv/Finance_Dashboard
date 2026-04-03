export const formatCurrency = (amount) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount)

export const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })

export const getSummary = (transactions) => {
  const income   = transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0)
  const expenses = transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0)
  return { income, expenses, balance: income - expenses }
}

export const getFilteredTransactions = (transactions, filter, sortBy) => {
  let result = [...transactions]
  if (filter.type !== "all")     result = result.filter((t) => t.type === filter.type)
  if (filter.category !== "all") result = result.filter((t) => t.category === filter.category)
  if (filter.search) {
    const s = filter.search.toLowerCase()
    result = result.filter((t) => t.description.toLowerCase().includes(s) || t.category.toLowerCase().includes(s))
  }
  result.sort((a, b) => {
    if (sortBy === "date-desc")   return new Date(b.date) - new Date(a.date)
    if (sortBy === "date-asc")    return new Date(a.date) - new Date(b.date)
    if (sortBy === "amount-desc") return b.amount - a.amount
    if (sortBy === "amount-asc")  return a.amount - b.amount
    return 0
  })
  return result
}

export const exportCSV = (transactions) => {
  const headers = ["Date", "Description", "Category", "Type", "Amount"]
  const rows    = transactions.map((t) => [t.date, t.description, t.category, t.type, t.amount])
  const csv     = [headers, ...rows].map((r) => r.join(",")).join("\n")
  const blob    = new Blob([csv], { type: "text/csv" })
  const url     = URL.createObjectURL(blob)
  const a       = document.createElement("a")
  a.href = url; a.download = "transactions.csv"; a.click()
}
