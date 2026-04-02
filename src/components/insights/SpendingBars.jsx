import { useMemo } from 'react'
import { useApp } from '../../context/AppContext'
import { getCategoryBreakdown, formatCurrency } from '../../utils/helpers'
import { CATEGORY_COLORS, CATEGORY_EMOJIS } from '../../data/constants'

export default function SpendingBars() {
  const { state } = useApp()
  const data = useMemo(() => getCategoryBreakdown(state.transactions), [state.transactions])

  const expenses = state.transactions.filter(t => t.type === 'expense')
  const total = expenses.reduce((s, t) => s + t.amount, 0)

  if (!data.length) return (
    <div className="insight-card">
      <div className="insight-card-title">💰 Spending by Category</div>
      <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--text-sm)' }}>No expense data yet.</p>
    </div>
  )

  const topCat = data[0]

  return (
    <div className="insight-card">
      {/* Top Category Hero */}
      <div className="insight-card-title">🏆 Top Spending Category</div>
      <div className="top-category-hero">
        <div
          className="top-category-icon"
          style={{ background: `${CATEGORY_COLORS[topCat.name] || '#94a3b8'}20` }}
        >
          {CATEGORY_EMOJIS[topCat.name] || '📦'}
        </div>
        <div className="top-category-info">
          <h3>{topCat.name}</h3>
          <p>{topCat.pct}% of total expenses</p>
        </div>
        <div className="top-category-amount">
          <div className="big-num">{formatCurrency(topCat.value)}</div>
          <div className="pct">all time</div>
        </div>
      </div>

      {/* All Categories */}
      <div className="insight-card-title" style={{ marginTop: 'var(--space-5)' }}>💰 Spending by Category</div>
      <div className="spend-bar-list">
        {data.map(item => (
          <div key={item.name} className="spend-bar-item">
            <div className="spend-bar-header">
              <div className="spend-bar-name">
                <span>{CATEGORY_EMOJIS[item.name] || '📦'}</span>
                {item.name}
              </div>
              <div className="spend-bar-amount">{formatCurrency(item.value)}</div>
            </div>
            <div className="spend-bar-track">
              <div
                className="spend-bar-fill"
                style={{
                  width: `${item.pct}%`,
                  background: CATEGORY_COLORS[item.name] || '#94a3b8',
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
