export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

export const formatDate = (dateStr) => {
  const date = new Date(dateStr + 'T00:00:00')
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export const formatDateShort = (dateStr) => {
  const date = new Date(dateStr + 'T00:00:00')
  return date.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
  })
}

export const getMonthLabel = (monthsAgo) => {
  const date = new Date()
  date.setMonth(date.getMonth() - monthsAgo)
  return date.toLocaleDateString('en-IN', { month: 'short', year: '2-digit' })
}

export const exportToCSV = (transactions, filename = 'finflow_transactions.csv') => {
  const headers = ['Date', 'Merchant', 'Description', 'Category', 'Type', 'Amount']
  const rows = transactions.map(tx => [
    tx.date,
    tx.merchant,
    tx.description,
    tx.category,
    tx.type,
    tx.amount,
  ])

  const csvContent = [headers, ...rows]
    .map(row => row.map(cell => `"${String(cell).replace(/"/g, '""')}"`).join(','))
    .join('\n')

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  a.click()
  URL.revokeObjectURL(url)
}

export const getMonthKey = (dateStr) => dateStr.slice(0, 7) // 'YYYY-MM'

export const getCurrentMonthKey = () => new Date().toISOString().slice(0, 7)

export const getPrevMonthKey = () => {
  const d = new Date()
  d.setMonth(d.getMonth() - 1)
  return d.toISOString().slice(0, 7)
}

export const getMonthlyData = (transactions) => {
  const months = []
  for (let i = 5; i >= 0; i--) {
    const d = new Date()
    d.setDate(1)
    d.setMonth(d.getMonth() - i)
    const key = d.toISOString().slice(0, 7)
    const label = d.toLocaleDateString('en-IN', { month: 'short' })

    const monthTx = transactions.filter(tx => tx.date.startsWith(key))
    const income = monthTx.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
    const expense = monthTx.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
    const balance = income - expense

    months.push({ key, label, income, expense, balance })
  }
  return months
}

export const getCategoryBreakdown = (transactions) => {
  const expenses = transactions.filter(t => t.type === 'expense')
  const total = expenses.reduce((s, t) => s + t.amount, 0)
  const map = {}
  expenses.forEach(t => {
    map[t.category] = (map[t.category] || 0) + t.amount
  })
  return Object.entries(map)
    .map(([name, value]) => ({ name, value, pct: total > 0 ? ((value / total) * 100).toFixed(1) : 0 }))
    .sort((a, b) => b.value - a.value)
}
