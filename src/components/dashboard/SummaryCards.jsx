import { useMemo } from 'react'
import { TrendingUp, TrendingDown, Wallet, PiggyBank } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { formatCurrency, getCurrentMonthKey, getPrevMonthKey } from '../../utils/helpers'

export default function SummaryCards() {
  const { state } = useApp()
  const txs = state.transactions

  const stats = useMemo(() => {
    const curKey = getCurrentMonthKey()
    const prevKey = getPrevMonthKey()

    const curIncome = txs.filter(t => t.type === 'income' && t.date.startsWith(curKey)).reduce((s, t) => s + t.amount, 0)
    const curExpense = txs.filter(t => t.type === 'expense' && t.date.startsWith(curKey)).reduce((s, t) => s + t.amount, 0)
    const prevIncome = txs.filter(t => t.type === 'income' && t.date.startsWith(prevKey)).reduce((s, t) => s + t.amount, 0)
    const prevExpense = txs.filter(t => t.type === 'expense' && t.date.startsWith(prevKey)).reduce((s, t) => s + t.amount, 0)

    const totalIncome = txs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0)
    const totalExpense = txs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
    const balance = totalIncome - totalExpense

    const savingsRate = curIncome > 0 ? (((curIncome - curExpense) / curIncome) * 100).toFixed(1) : 0
    const prevSavingsRate = prevIncome > 0 ? (((prevIncome - prevExpense) / prevIncome) * 100).toFixed(1) : 0

    const incomeTrend = prevIncome > 0 ? (((curIncome - prevIncome) / prevIncome) * 100).toFixed(1) : null
    const expenseTrend = prevExpense > 0 ? (((curExpense - prevExpense) / prevExpense) * 100).toFixed(1) : null

    return { balance, curIncome, curExpense, savingsRate, incomeTrend, expenseTrend, prevSavingsRate }
  }, [txs])

  const cards = [
    {
      id: 'balance',
      label: 'Net Balance',
      value: formatCurrency(stats.balance),
      icon: <Wallet size={22} />,
      variant: 'balance',
      footer: 'All time net worth',
      trend: null,
    },
    {
      id: 'income',
      label: 'This Month Income',
      value: formatCurrency(stats.curIncome),
      icon: <TrendingUp size={22} />,
      variant: 'income',
      footer: 'vs last month',
      trend: stats.incomeTrend,
      trendUp: parseFloat(stats.incomeTrend) >= 0,
    },
    {
      id: 'expense',
      label: 'This Month Expenses',
      value: formatCurrency(stats.curExpense),
      icon: <TrendingDown size={22} />,
      variant: 'expense',
      footer: 'vs last month',
      trend: stats.expenseTrend,
      trendUp: parseFloat(stats.expenseTrend) < 0, // lower expense = good
    },
    {
      id: 'savings',
      label: 'Savings Rate',
      value: `${stats.savingsRate}%`,
      icon: <PiggyBank size={22} />,
      variant: 'savings',
      footer: `Last month: ${stats.prevSavingsRate}%`,
      trend: null,
    },
  ]

  return (
    <div className="summary-grid">
      {cards.map(card => (
        <div key={card.id} className={`summary-card ${card.variant}`}>
          <div className="summary-card-header">
            <div className="summary-card-label">{card.label}</div>
            <div className={`summary-card-icon ${card.variant}`}>{card.icon}</div>
          </div>
          <div className="summary-card-value">{card.value}</div>
          <div className="summary-card-footer">
            {card.trend !== null && (
              <span className={`trend-badge ${card.trendUp ? 'up' : 'down'}`}>
                {card.trendUp ? '↑' : '↓'} {Math.abs(card.trend)}%
              </span>
            )}
            <span>{card.footer}</span>
          </div>
        </div>
      ))}
    </div>
  )
}
