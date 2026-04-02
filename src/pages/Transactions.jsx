import { useMemo, useState } from 'react'
import { Plus, Download } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { ROLES } from '../data/constants'
import { exportToCSV } from '../utils/helpers'
import FilterBar from '../components/transactions/FilterBar'
import TransactionTable from '../components/transactions/TransactionTable'
import TransactionModal from '../components/transactions/TransactionModal'

export default function Transactions() {
  const { state } = useApp()
  const isAdmin = state.role === ROLES.ADMIN
  const [showModal, setShowModal] = useState(false)

  const filtered = useMemo(() => {
    let txs = state.transactions
    const { search, category, type, month } = state.filters

    if (search) {
      const q = search.toLowerCase()
      txs = txs.filter(t =>
        t.merchant.toLowerCase().includes(q) ||
        (t.description && t.description.toLowerCase().includes(q))
      )
    }
    if (category !== 'all') txs = txs.filter(t => t.category === category)
    if (type !== 'all') txs = txs.filter(t => t.type === type)
    if (month !== 'all') txs = txs.filter(t => t.date.startsWith(month))

    return txs.sort((a, b) => new Date(b.date) - new Date(a.date))
  }, [state.transactions, state.filters])

  return (
    <div className="transactions-page page-enter">
      <div className="page-header">
        <h1>Transactions</h1>
        <p>Showing {filtered.length} of {state.transactions.length} transactions</p>
      </div>

      <div className="transactions-header">
        <FilterBar />
        <div style={{ display: 'flex', gap: 'var(--space-2)', flexShrink: 0 }}>
          <button
            className="btn btn-secondary"
            onClick={() => exportToCSV(filtered)}
            title="Export to CSV"
          >
            <Download size={15} /> Export CSV
          </button>
          {isAdmin && (
            <button className="btn btn-primary" onClick={() => setShowModal(true)}>
              <Plus size={15} /> Add Transaction
            </button>
          )}
        </div>
      </div>

      <TransactionTable filtered={filtered} />

      {showModal && <TransactionModal onClose={() => setShowModal(false)} />}
    </div>
  )
}
