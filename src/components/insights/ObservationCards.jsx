import { useMemo } from 'react'
import { useApp } from '../../context/AppContext'
import { getMonthlyData, getCategoryBreakdown, formatCurrency, getCurrentMonthKey, getPrevMonthKey } from '../../utils/helpers'
import { CATEGORY_EMOJIS } from '../../data/constants'

export default function ObservationCards() {
  const { state } = useApp()

  const observations = useMemo(() => {
    const txs = state.transactions
    const monthly = getMonthlyData(txs)
    const curMonth = monthly[monthly.length - 1]
    const prevMonth = monthly[monthly.length - 2]
    const breakdown = getCategoryBreakdown(txs)

    const obs = []

    // Savings rate observation
    if (curMonth.income > 0) {
      const savings = curMonth.income - curMonth.expense
      const rate = ((savings / curMonth.income) * 100).toFixed(0)
      obs.push({
        emoji: savings >= 0 ? '💚' : '🔴',
        bg: savings >= 0 ? 'var(--income-bg)' : 'var(--expense-bg)',
        color: savings >= 0 ? 'var(--income)' : 'var(--expense)',
        title: `Savings rate: ${Math.abs(rate)}%`,
        desc: savings >= 0
          ? `You saved ${formatCurrency(savings)} this month. Great job!`
          : `You overspent by ${formatCurrency(Math.abs(savings))} this month.`,
      })
    }

    // Expense vs prev month
    if (prevMonth && prevMonth.expense > 0) {
      const diff = curMonth.expense - prevMonth.expense
      const pct = ((Math.abs(diff) / prevMonth.expense) * 100).toFixed(0)
      obs.push({
        emoji: diff <= 0 ? '📉' : '📈',
        bg: diff <= 0 ? 'var(--income-bg)' : 'var(--expense-bg)',
        color: diff <= 0 ? 'var(--income)' : 'var(--expense)',
        title: diff <= 0 ? `Spent ${pct}% less vs last month` : `Spent ${pct}% more vs last month`,
        desc: diff <= 0
          ? `You reduced expenses by ${formatCurrency(Math.abs(diff))} compared to last month.`
          : `Your expenses increased by ${formatCurrency(diff)} compared to last month.`,
      })
    }

    // Top spending category
    if (breakdown.length > 0) {
      const top = breakdown[0]
      obs.push({
        emoji: CATEGORY_EMOJIS[top.name] || '📦',
        bg: 'var(--warning-bg)',
        color: 'var(--warning)',
        title: `Top spend: ${top.name}`,
        desc: `${top.name} accounts for ${top.pct}% of your total spending (${formatCurrency(top.value)}).`,
      })
    }

    // Investment check
    const investTx = txs.filter(t => t.category === 'Investment' && t.date.startsWith(getCurrentMonthKey()))
    if (investTx.length > 0) {
      const total = investTx.reduce((s, t) => s + t.amount, 0)
      obs.push({
        emoji: '📈',
        bg: 'var(--primary-glow)',
        color: 'var(--primary)',
        title: 'Investing this month',
        desc: `You've invested ${formatCurrency(total)} this month. Keep building your future!`,
      })
    } else {
      obs.push({
        emoji: '💭',
        bg: 'var(--bg-base)',
        color: 'var(--text-secondary)',
        title: 'No investments this month',
        desc: 'Consider setting aside some money for investments or savings.',
      })
    }

    return obs
  }, [state.transactions])

  return (
    <div className="insight-card">
      <div className="insight-card-title">💡 Observations</div>
      <div className="observations-grid">
        {observations.map((obs, i) => (
          <div key={i} className="observation-card" style={{ background: `${obs.bg}` }}>
            <div className="observation-icon" style={{ background: obs.bg, fontSize: 20 }}>
              {obs.emoji}
            </div>
            <div className="observation-text">
              <h4>{obs.title}</h4>
              <p>{obs.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
