import SummaryCards from '../components/dashboard/SummaryCards'
import BalanceTrend from '../components/dashboard/BalanceTrend'
import SpendingBreakdown from '../components/dashboard/SpendingBreakdown'
import RecentTransactions from '../components/dashboard/RecentTransactions'

export default function Dashboard() {
  return (
    <div className="page-enter">
      <div className="page-header">
        <h1>Good morning! 👋</h1>
        <p>Here's what's happening with your finances today.</p>
      </div>

      <SummaryCards />

      <div className="charts-grid">
        <BalanceTrend />
        <SpendingBreakdown />
      </div>

      <div className="dashboard-bottom">
        <RecentTransactions />
        <div className="chart-card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 'var(--space-8)', gap: 'var(--space-3)' }}>
          <div style={{ fontSize: 48 }}>💡</div>
          <h3 style={{ fontWeight: 700, color: 'var(--text-primary)', textAlign: 'center' }}>Financial Tip</h3>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', textAlign: 'center', lineHeight: 1.7 }}>
            The 50/30/20 rule suggests spending 50% on needs, 30% on wants, and saving 20% of your income.
          </p>
          <div style={{ marginTop: 'var(--space-3)', padding: '8px 16px', background: 'var(--primary-glow)', borderRadius: 'var(--radius-full)', fontSize: 'var(--text-xs)', color: 'var(--primary)', fontWeight: 600 }}>
            View Full Insights →
          </div>
        </div>
      </div>
    </div>
  )
}
