import React, { useState, useEffect } from 'react'

export const showToast = (message) => {
  const event = new CustomEvent('show-toast', { detail: message })
  window.dispatchEvent(event)
}

export const Toast = () => {
  const [toast, setToast] = useState({ message: '', visible: false })

  useEffect(() => {
    const handleShowToast = (e) => {
      setToast({ message: e.detail, visible: true })
    }

    window.addEventListener('show-toast', handleShowToast)
    return () => window.removeEventListener('show-toast', handleShowToast)
  }, [])

  useEffect(() => {
    if (toast.visible) {
      const timer = setTimeout(() => {
        setToast((prev) => ({ ...prev, visible: false }))
      }, 3000)
      return () => clearTimeout(timer)
    }
  }, [toast.visible, toast.message])

  return (
    <div 
      id="vToast" 
      className={toast.visible ? 'show' : ''}
      style={{ pointerEvents: 'none' }}
    >
      {toast.message}
    </div>
  )
}
