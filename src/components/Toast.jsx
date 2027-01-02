import { useEffect } from 'react'

function Toast({ toast, onDone }) {
  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(onDone, 2500)
    return () => clearTimeout(timer)
  }, [toast])

  return toast && <div key={toast.id} className="toast" role="status">✓ {toast.text}</div>
}

export default Toast
