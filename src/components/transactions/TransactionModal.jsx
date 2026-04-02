import { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { CATEGORIES } from '../../data/constants'

const EMPTY_FORM = {
  date: new Date().toISOString().split('T')[0],
  merchant: '',
  description: '',
  amount: '',
  category: 'Food',
  type: 'expense',
}

export default function TransactionModal({ transaction, onClose }) {
  const { actions } = useApp()
  const isEdit = Boolean(transaction)
  const [form, setForm] = useState(isEdit ? { ...transaction, amount: String(transaction.amount) } : EMPTY_FORM)
  const [errors, setErrors] = useState({})

  // Prevent scroll
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const validate = () => {
    const e = {}
    if (!form.merchant.trim()) e.merchant = 'Merchant name is required'
    if (!form.date) e.date = 'Date is required'
    if (!form.amount || isNaN(Number(form.amount)) || Number(form.amount) <= 0) e.amount = 'Enter a valid amount'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return
    const payload = { ...form, amount: Number(form.amount) }
    if (isEdit) {
      actions.editTransaction(payload)
    } else {
      actions.addTransaction(payload)
    }
    onClose()
  }

  const set = (key, val) => {
    setForm(f => ({ ...f, [key]: val }))
    if (errors[key]) setErrors(e => ({ ...e, [key]: undefined }))
  }

  return (
    <div className="modal-backdrop" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="modal">
        <div className="modal-header">
          <span className="modal-title">{isEdit ? '✏️ Edit Transaction' : '➕ Add Transaction'}</span>
          <button className="modal-close" onClick={onClose} aria-label="Close modal"><X size={16} /></button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {/* Type toggle */}
            <div className="form-group">
              <label className="form-label">Transaction Type</label>
              <div className="type-filter-pills" style={{ width: 'fit-content', padding: 4 }}>
                {['expense', 'income'].map(t => (
                  <button
                    key={t}
                    type="button"
                    className={`type-pill ${t} ${form.type === t ? 'active' : ''}`}
                    onClick={() => set('type', t)}
                    style={{ padding: '6px 18px', textTransform: 'capitalize' }}
                  >
                    {t === 'income' ? '💰' : '💸'} {t.charAt(0).toUpperCase() + t.slice(1)}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Merchant / Source *</label>
                <input
                  className="form-input"
                  placeholder="e.g. Zomato, Salary"
                  value={form.merchant}
                  onChange={e => set('merchant', e.target.value)}
                />
                {errors.merchant && <span className="form-error">{errors.merchant}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Date *</label>
                <input
                  type="date"
                  className="form-input"
                  value={form.date}
                  onChange={e => set('date', e.target.value)}
                />
                {errors.date && <span className="form-error">{errors.date}</span>}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Description</label>
              <input
                className="form-input"
                placeholder="Optional note..."
                value={form.description}
                onChange={e => set('description', e.target.value)}
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Amount (₹) *</label>
                <input
                  type="number"
                  className="form-input"
                  placeholder="0"
                  min="1"
                  value={form.amount}
                  onChange={e => set('amount', e.target.value)}
                />
                {errors.amount && <span className="form-error">{errors.amount}</span>}
              </div>
              <div className="form-group">
                <label className="form-label">Category</label>
                <select
                  className="form-input"
                  value={form.category}
                  onChange={e => set('category', e.target.value)}
                >
                  {CATEGORIES.filter(c => c !== 'Other' || form.category === 'Other').map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">
              {isEdit ? 'Save Changes' : 'Add Transaction'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
