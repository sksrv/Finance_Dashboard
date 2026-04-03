export const initialTransactions = [
  { id: 1,  date: "2024-01-05", description: "Salary",                amount: 85000, category: "Income",        type: "income"  },
  { id: 2,  date: "2024-01-08", description: "Rent",                  amount: 22000, category: "Housing",       type: "expense" },
  { id: 3,  date: "2024-01-10", description: "Groceries - BigBasket", amount: 3200,  category: "Food",          type: "expense" },
  { id: 4,  date: "2024-01-12", description: "Swiggy Order",          amount: 850,   category: "Food",          type: "expense" },
  { id: 5,  date: "2024-01-14", description: "Uber Ride",             amount: 450,   category: "Transport",     type: "expense" },
  { id: 6,  date: "2024-01-15", description: "Netflix Subscription",  amount: 649,   category: "Entertainment", type: "expense" },
  { id: 7,  date: "2024-01-18", description: "Electricity Bill",      amount: 1800,  category: "Utilities",     type: "expense" },
  { id: 8,  date: "2024-01-20", description: "Freelance Project",     amount: 15000, category: "Income",        type: "income"  },
  { id: 9,  date: "2024-01-22", description: "Gym Membership",        amount: 1500,  category: "Health",        type: "expense" },
  { id: 10, date: "2024-01-25", description: "Online Shopping",       amount: 4200,  category: "Shopping",      type: "expense" },
  { id: 11, date: "2024-02-01", description: "Salary",                amount: 85000, category: "Income",        type: "income"  },
  { id: 12, date: "2024-02-03", description: "Rent",                  amount: 22000, category: "Housing",       type: "expense" },
  { id: 13, date: "2024-02-07", description: "Groceries - DMart",     amount: 2800,  category: "Food",          type: "expense" },
  { id: 14, date: "2024-02-10", description: "Movie Tickets",         amount: 1200,  category: "Entertainment", type: "expense" },
  { id: 15, date: "2024-02-12", description: "Metro Pass",            amount: 800,   category: "Transport",     type: "expense" },
  { id: 16, date: "2024-02-15", description: "Doctor Visit",          amount: 1200,  category: "Health",        type: "expense" },
  { id: 17, date: "2024-02-18", description: "Internet Bill",         amount: 999,   category: "Utilities",     type: "expense" },
  { id: 18, date: "2024-02-20", description: "Bonus",                 amount: 20000, category: "Income",        type: "income"  },
  { id: 19, date: "2024-02-22", description: "Clothes Shopping",      amount: 5500,  category: "Shopping",      type: "expense" },
  { id: 20, date: "2024-02-25", description: "Restaurant Dinner",     amount: 2100,  category: "Food",          type: "expense" },
  { id: 21, date: "2024-03-01", description: "Salary",                amount: 85000, category: "Income",        type: "income"  },
  { id: 22, date: "2024-03-03", description: "Rent",                  amount: 22000, category: "Housing",       type: "expense" },
  { id: 23, date: "2024-03-06", description: "Groceries - Zepto",     amount: 3600,  category: "Food",          type: "expense" },
  { id: 24, date: "2024-03-10", description: "Ola Ride",              amount: 620,   category: "Transport",     type: "expense" },
  { id: 25, date: "2024-03-12", description: "Spotify Premium",       amount: 119,   category: "Entertainment", type: "expense" },
  { id: 26, date: "2024-03-15", description: "Medicines",             amount: 890,   category: "Health",        type: "expense" },
  { id: 27, date: "2024-03-18", description: "Water Bill",            amount: 300,   category: "Utilities",     type: "expense" },
  { id: 28, date: "2024-03-20", description: "Freelance Project",     amount: 25000, category: "Income",        type: "income"  },
  { id: 29, date: "2024-03-25", description: "Laptop Bag",            amount: 2800,  category: "Shopping",      type: "expense" },
  { id: 30, date: "2024-03-28", description: "Weekend Trip",          amount: 8500,  category: "Travel",        type: "expense" },
]

export const monthlyData = [
  { month: "Jan", income: 100000, expenses: 34649, balance: 65351 },
  { month: "Feb", income: 105000, expenses: 36799, balance: 68201 },
  { month: "Mar", income: 110000, expenses: 38829, balance: 71171 },
]

export const getCategoryBreakdown = (transactions) => {
  const expenses = transactions.filter((t) => t.type === "expense")
  const totals = {}
  expenses.forEach((t) => { totals[t.category] = (totals[t.category] || 0) + t.amount })
  return Object.entries(totals)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
}

export const CATEGORY_COLORS = {
  Housing:       "#6366f1",
  Food:          "#f59e0b",
  Transport:     "#10b981",
  Entertainment: "#ec4899",
  Health:        "#14b8a6",
  Shopping:      "#f97316",
  Utilities:     "#8b5cf6",
  Travel:        "#3b82f6",
  Income:        "#22c55e",
}

export const CATEGORIES = ["Housing", "Food", "Transport", "Entertainment", "Health", "Shopping", "Utilities", "Travel"]
