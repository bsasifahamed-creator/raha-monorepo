'use client'
import { removeToast } from '@/store/slices/toastSlice'
import { useSelector } from 'react-redux'
import Toast from './Toast'

const ToastProvider = () => {
  const toasts = useSelector((state) => state.toast.toasts)

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col items-end gap-2">
      {toasts.map((toast) => (
        <Toast
          haveClose={toast.haveClose}
          message={toast.message}
          title={toast.title}
          type={toast.type}
          closeToast={() => removeToast(toast.id)}
          key={toast.id}
          id={toast.id}
          duration={toast.duration}
        />
      ))}
    </div>
  )
}

export default ToastProvider
