import { Search, X } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { CATEGORIES } from '../../data/constants'

const MONTHS = [
  { value: 'all', label: 'All Time' },
  { value: '2026-04', label: 'Apr 2026' },
  { value: '2026-03', label: 'Mar 2026' },
  { value: '2026-02', label: 'Feb 2026' },
  { value: '2026-01', label: 'Jan 2026' },
  { value: '2025-12', label: 'Dec 2025' },
  { value: '2025-11', label: 'Nov 2025' },
]

export default function FilterBar() {
  const { state, actions } = useApp()
  const { filters } = state

  const hasActiveFilters = filters.search || filters.category !== 'all' || filters.type !== 'all' || filters.month !== 'all'

  return (
    <div className="filter-bar">
      {/* Search */}
      <div className="filter-input-wrapper">
        <span className="filter-input-icon"><Search size={15} /></span>
        <input
          className="filter-input"
          placeholder="Search merchant or description..."
          value={filters.search}
          onChange={e => actions.setFilter('search', e.target.value)}
          aria-label="Search transactions"
        />
      </div>

      <div className="filter-separator" />

      {/* Category */}
      <select
        className="filter-select"
        value={filters.category}
        onChange={e => actions.setFilter('category', e.target.value)}
        aria-label="Filter by category"
      >
        <option value="all">All Categories</option>
        {CATEGORIES.map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>

      {/* Month */}
      <select
        className="filter-select"
        value={filters.month}
        onChange={e => actions.setFilter('month', e.target.value)}
        aria-label="Filter by month"
      >
        {MONTHS.map(m => (
          <option key={m.value} value={m.value}>{m.label}</option>
        ))}
      </select>

      {/* Type pills */}
      <div className="type-filter-pills">
        {['all', 'income', 'expense'].map(t => (
          <button
            key={t}
            className={`type-pill ${t} ${filters.type === t ? 'active' : ''}`}
            onClick={() => actions.setFilter('type', t)}
          >
            {t === 'all' ? 'All' : t === 'income' ? '💰 Income' : '💸 Expense'}
          </button>
        ))}
      </div>

      {/* Clear Filters */}
      {hasActiveFilters && (
        <button className="btn btn-secondary btn-sm" onClick={actions.resetFilters} title="Clear all filters">
          <X size={13} /> Clear
        </button>
      )}
    </div>
  )
}
