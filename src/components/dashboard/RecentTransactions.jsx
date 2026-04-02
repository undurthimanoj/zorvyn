import { useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { formatDateShort, formatCurrency } from '../../utils/helpers'
import { CATEGORY_COLORS, CATEGORY_EMOJIS } from '../../data/constants'

export default function RecentTransactions() {
  const { state } = useApp()
  const navigate = useNavigate()

  const recent = useMemo(() => {
    return [...state.transactions]
      .sort((a, b) => new Date(b.date) - new Date(a.date))
      .slice(0, 5)
  }, [state.transactions])

  if (!recent.length) return null

  return (
    <div className="chart-card">
      <div className="chart-card-header">
        <div>
          <div className="chart-card-title">Recent Transactions</div>
          <div className="chart-card-subtitle">Last 5 activities</div>
        </div>
        <button
          className="btn btn-secondary btn-sm"
          onClick={() => navigate('/transactions')}
          style={{ display: 'flex', alignItems: 'center', gap: 4 }}
        >
          View All <ArrowRight size={12} />
        </button>
      </div>
      <div className="recent-tx-list">
        {recent.map(tx => (
          <div key={tx.id} className="recent-tx-item">
            <div
              className="recent-tx-icon"
              style={{ background: `${CATEGORY_COLORS[tx.category] || '#94a3b8'}20` }}
            >
              {CATEGORY_EMOJIS[tx.category] || '📦'}
            </div>
            <div className="recent-tx-info">
              <div className="recent-tx-merchant">{tx.merchant}</div>
              <div className="recent-tx-date">{formatDateShort(tx.date)} · {tx.category}</div>
            </div>
            <div
              className="recent-tx-amount"
              style={{ color: tx.type === 'income' ? 'var(--income)' : 'var(--expense)' }}
            >
              {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
