import { useState, useMemo } from 'react'
import { ChevronUp, ChevronDown, Pencil, Trash2 } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { formatDate, formatCurrency } from '../../utils/helpers'
import { CATEGORY_COLORS, CATEGORY_EMOJIS, ROLES, ITEMS_PER_PAGE } from '../../data/constants'
import TransactionModal from './TransactionModal'

const CategoryBadge = ({ category }) => (
  <span
    className="cat-badge"
    style={{
      background: `${CATEGORY_COLORS[category] || '#94a3b8'}18`,
      color: CATEGORY_COLORS[category] || '#94a3b8',
    }}
  >
    {CATEGORY_EMOJIS[category] || '📦'} {category}
  </span>
)

export default function TransactionTable({ filtered }) {
  const { state, actions } = useApp()
  const isAdmin = state.role === ROLES.ADMIN

  const [sortKey, setSortKey] = useState('date')
  const [sortDir, setSortDir] = useState('desc')
  const [page, setPage] = useState(1)
  const [editing, setEditing] = useState(null)

  const handleSort = (key) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc')
    else { setSortKey(key); setSortDir('desc') }
    setPage(1)
  }

  const sorted = useMemo(() => {
    return [...filtered].sort((a, b) => {
      let av = a[sortKey], bv = b[sortKey]
      if (sortKey === 'date') { av = new Date(av); bv = new Date(bv) }
      if (sortKey === 'amount') { av = Number(av); bv = Number(bv) }
      return sortDir === 'asc' ? (av > bv ? 1 : -1) : (av < bv ? 1 : -1)
    })
  }, [filtered, sortKey, sortDir])

  const totalPages = Math.ceil(sorted.length / ITEMS_PER_PAGE)
  const paginated = sorted.slice((page - 1) * ITEMS_PER_PAGE, page * ITEMS_PER_PAGE)

  const SortIcon = ({ col }) => {
    if (sortKey !== col) return <ChevronDown size={12} className="sort-icon" opacity={0.3} />
    return sortDir === 'asc' ? <ChevronUp size={12} className="sort-icon" /> : <ChevronDown size={12} className="sort-icon" />
  }

  const handleDelete = (id) => {
    if (window.confirm('Delete this transaction?')) actions.deleteTransaction(id)
  }

  if (!filtered.length) {
    return (
      <div className="transactions-table-wrapper">
        <div className="empty-state">
          <div className="empty-state-icon">🔍</div>
          <div className="empty-state-title">No transactions found</div>
          <div className="empty-state-desc">Try adjusting your filters or adding a new transaction.</div>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className="transactions-table-wrapper">
        <table className="transactions-table">
          <thead>
            <tr>
              <th onClick={() => handleSort('date')} className={sortKey === 'date' ? 'sorted' : ''}>
                Date <SortIcon col="date" />
              </th>
              <th>Merchant</th>
              <th onClick={() => handleSort('category')} className={sortKey === 'category' ? 'sorted' : ''}>
                Category <SortIcon col="category" />
              </th>
              <th>Type</th>
              <th onClick={() => handleSort('amount')} className={sortKey === 'amount' ? 'sorted' : ''} style={{ textAlign: 'right' }}>
                Amount <SortIcon col="amount" />
              </th>
              {isAdmin && <th style={{ textAlign: 'center' }}>Actions</th>}
            </tr>
          </thead>
          <tbody>
            {paginated.map(tx => (
              <tr key={tx.id}>
                <td style={{ color: 'var(--text-secondary)', whiteSpace: 'nowrap' }}>{formatDate(tx.date)}</td>
                <td>
                  <div className="transaction-merchant">{tx.merchant}</div>
                  {tx.description && <div className="transaction-desc">{tx.description}</div>}
                </td>
                <td><CategoryBadge category={tx.category} /></td>
                <td>
                  <span className={`type-badge ${tx.type}`}>
                    {tx.type === 'income' ? '↑ Income' : '↓ Expense'}
                  </span>
                </td>
                <td style={{ textAlign: 'right' }}>
                  <span className={tx.type === 'income' ? 'amount-positive' : 'amount-negative'}>
                    {tx.type === 'income' ? '+' : '-'}{formatCurrency(tx.amount)}
                  </span>
                </td>
                {isAdmin && (
                  <td style={{ textAlign: 'center', whiteSpace: 'nowrap' }}>
                    <button
                      className="action-btn edit"
                      onClick={() => setEditing(tx)}
                      title="Edit transaction"
                      aria-label="Edit"
                    >
                      <Pencil size={13} />
                    </button>
                    <button
                      className="action-btn delete"
                      onClick={() => handleDelete(tx.id)}
                      title="Delete transaction"
                      aria-label="Delete"
                    >
                      <Trash2 size={13} />
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>

        {totalPages > 1 && (
          <div className="pagination">
            <div className="pagination-info">
              Showing {(page - 1) * ITEMS_PER_PAGE + 1}–{Math.min(page * ITEMS_PER_PAGE, sorted.length)} of {sorted.length} transactions
            </div>
            <div className="pagination-controls">
              <button className="page-btn" onClick={() => setPage(p => p - 1)} disabled={page === 1}>‹</button>
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter(p => p === 1 || p === totalPages || Math.abs(p - page) <= 1)
                .map((p, idx, arr) => (
                  <>
                    {idx > 0 && arr[idx - 1] !== p - 1 && <span key={`...${p}`} className="page-btn" style={{ border: 'none' }}>…</span>}
                    <button key={p} className={`page-btn ${p === page ? 'active' : ''}`} onClick={() => setPage(p)}>{p}</button>
                  </>
                ))
              }
              <button className="page-btn" onClick={() => setPage(p => p + 1)} disabled={page === totalPages}>›</button>
            </div>
          </div>
        )}
      </div>

      {editing && (
        <TransactionModal transaction={editing} onClose={() => setEditing(null)} />
      )}
    </>
  )
}
