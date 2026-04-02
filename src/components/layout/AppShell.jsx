import { useState } from 'react'
import Sidebar from './Sidebar'
import Header from './Header'
import ToastContainer from '../ui/ToastContainer'

export default function AppShell({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="app-layout">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="app-main">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        <main className="app-content page-enter">
          {children}
        </main>
      </div>
      <ToastContainer />
    </div>
  )
}
