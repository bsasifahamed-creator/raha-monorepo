'use client'
import { removeToast } from '@/store/slices/toastSlice'
import { cn } from '@/utils/class-utils'
import { useEffect, useMemo, useRef, useState } from 'react'
import { useDispatch } from 'react-redux'
import { CloseIcon, FailedIcon, SuccessIcon } from "../Icons"
import './toast.css'

const Toast = ({ id, title, message, haveClose, type, duration = 3000 }) => {
  const dispatch = useDispatch()
  const timerRef = useRef(null)
  const [hovered, setHovered] = useState(false)
  const [exiting, setExiting] = useState(false)

  const handleClose = () => {
    clearTimeout(timerRef.current)
    setExiting(true)
    setTimeout(() => {
      dispatch(removeToast(id))
      setExiting(false)
    }, 300) // match CSS exit duration
  }

  // Start the auto-dismiss timer
  useEffect(() => {
    if (!hovered) {
      timerRef.current = setTimeout(handleClose, duration)
    }

    return () => clearTimeout(timerRef.current)
  }, [dispatch, id, duration, hovered])

  const handleMouseEnter = () => {
    clearTimeout(timerRef.current)
    setHovered(true)
  }

  const handleMouseLeave = () => {
    setHovered(false)
  }

  const Icon = useMemo(() => {
    const icons = {
      success: SuccessIcon,
      error: FailedIcon
    }
    return icons[type]
  }, [type])

  return (
    <div
      className={cn(
        'py-3 px-4 w-[300px] bg-white flex gap-2 justify-between rounded-lg drop-shadow-[5px_4px_59px_rgba(0,0,0,0.17)]',
        exiting ? 'toast-exit' : 'toast-enter'
      )}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="flex items-start gap-2">
        {Icon && <Icon className="shrink-0" />}
        <div className="flex flex-col">
          {title && <span className="font-medium text-[#19213D]">{title}</span>}
          <span className="text-xs text-[#666F8D]">{message}</span>
        </div>
      </div>
      <div>
        {haveClose && (
          <button
            type="button"
            onClick={handleClose}
            className="inline-flex ml-auto items-center cursor-pointer text-[#5C5C5C]"
            aria-label="Close"
          >
            <CloseIcon />
          </button>
        )}
      </div>
    </div>
  )
}

export default Toast
