import MonthlyComparison from '../components/insights/MonthlyComparison'
import SpendingBars from '../components/insights/SpendingBars'
import ObservationCards from '../components/insights/ObservationCards'

export default function Insights() {
  return (
    <div className="page-enter">
      <div className="page-header">
        <h1>Insights</h1>
        <p>Understand your spending patterns and financial health.</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-5)' }}>
        <div className="insights-grid">
          <MonthlyComparison />
          <SpendingBars />
        </div>
        <ObservationCards />
      </div>
    </div>
  )
}
