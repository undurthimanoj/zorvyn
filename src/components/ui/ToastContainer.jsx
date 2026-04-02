import { CheckCircle, Info, AlertCircle } from 'lucide-react'
import { useApp } from '../../context/AppContext'

const icons = {
  success: <CheckCircle size={16} color="var(--income)" />,
  info: <Info size={16} color="var(--primary)" />,
  error: <AlertCircle size={16} color="var(--expense)" />,
}

export default function ToastContainer() {
  const { state } = useApp()

  if (!state.toasts.length) return null

  return (
    <div className="toast-container">
      {state.toasts.map(toast => (
        <div key={toast.id} className={`toast ${toast.variant}`}>
          {icons[toast.variant] || icons.info}
          {toast.message}
        </div>
      ))}
    </div>
  )
}
