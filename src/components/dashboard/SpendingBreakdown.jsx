import { useMemo } from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { useApp } from '../../context/AppContext'
import { getCategoryBreakdown, formatCurrency } from '../../utils/helpers'
import { CATEGORY_COLORS, CATEGORY_EMOJIS } from '../../data/constants'

const CustomTooltip = ({ active, payload }) => {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div style={{
      background: 'var(--bg-elevated)', border: '1px solid var(--border)',
      borderRadius: 'var(--radius-md)', padding: '10px 14px',
      boxShadow: 'var(--shadow-lg)', fontSize: 'var(--text-sm)',
    }}>
      <p style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
        {CATEGORY_EMOJIS[d.name] || '📦'} {d.name}
      </p>
      <p style={{ color: 'var(--text-secondary)', marginTop: 4 }}>{formatCurrency(d.value)} · {d.pct}%</p>
    </div>
  )
}

export default function SpendingBreakdown() {
  const { state } = useApp()
  const data = useMemo(() => getCategoryBreakdown(state.transactions).slice(0, 6), [state.transactions])

  if (!data.length) return null

  return (
    <div className="chart-card">
      <div className="chart-card-header">
        <div>
          <div className="chart-card-title">Spending Breakdown</div>
          <div className="chart-card-subtitle">By category</div>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={160}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={45}
            outerRadius={72}
            paddingAngle={3}
            dataKey="value"
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={CATEGORY_COLORS[entry.name] || '#94a3b8'} strokeWidth={0} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
        </PieChart>
      </ResponsiveContainer>
      <div className="chart-legend">
        {data.map(item => (
          <div key={item.name} className="legend-item">
            <div className="legend-dot-label">
              <div className="legend-dot" style={{ background: CATEGORY_COLORS[item.name] || '#94a3b8' }} />
              <span>{CATEGORY_EMOJIS[item.name]} {item.name}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span className="legend-value">{formatCurrency(item.value)}</span>
              <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-tertiary)', minWidth: 36 }}>{item.pct}%</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
