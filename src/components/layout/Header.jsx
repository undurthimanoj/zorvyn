import { useLocation } from 'react-router-dom'
import { Menu, Moon, Sun, Shield, Eye } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import { ROLES } from '../../data/constants'

const pageTitles = {
  '/': { title: 'Dashboard', subtitle: 'Your financial snapshot at a glance' },
  '/transactions': { title: 'Transactions', subtitle: 'Track every rupee in and out' },
  '/insights': { title: 'Insights', subtitle: 'Understand your spending patterns' },
}

export default function Header({ onMenuClick }) {
  const { state, actions } = useApp()
  const location = useLocation()
  const page = pageTitles[location.pathname] || pageTitles['/']
  const isAdmin = state.role === ROLES.ADMIN

  return (
    <header className="header">
      <div className="header-left">
        <button className="hamburger-btn" onClick={onMenuClick} aria-label="Toggle menu">
          <Menu size={18} />
        </button>
        <div>
          <div className="header-title">{page.title}</div>
          <div className="header-subtitle">{page.subtitle}</div>
        </div>
      </div>

      <div className="header-right">
        {/* Role Switcher */}
        <div className="role-switcher">
          <span className="role-label">
            {isAdmin ? <Shield size={12} style={{ display: 'inline', marginRight: 4, color: 'var(--primary)' }} /> : <Eye size={12} style={{ display: 'inline', marginRight: 4 }} />}
            Role:
          </span>
          <select
            className="role-select"
            value={state.role}
            onChange={e => actions.setRole(e.target.value)}
            aria-label="Switch role"
          >
            <option value={ROLES.VIEWER}>👁 Viewer</option>
            <option value={ROLES.ADMIN}>🛡 Admin</option>
          </select>
        </div>

        {/* Dark Mode Toggle */}
        <button
          className="dark-toggle"
          onClick={actions.toggleDarkMode}
          aria-label="Toggle dark mode"
          title={state.darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {state.darkMode ? <Sun size={16} /> : <Moon size={16} />}
        </button>
      </div>
    </header>
  )
}
