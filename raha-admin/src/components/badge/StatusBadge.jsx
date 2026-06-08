import { STATUS_STYLES } from '@/constants/statusStyle/statusStyle'
import { cn } from '@/utils/class-utils'
import React from 'react'

export default function StatusBadge({ status, className }) {
  const style = STATUS_STYLES[status] || STATUS_STYLES.Pending
  return (
    <div
      className={cn(
        'flex w-fit items-center justify-center rounded-full border px-2 py-0.5',
        style.border,
        style.bg,
        className
      )}
    >
      <span
        className={cn(
          'bg-clip-text text-xs leading-none font-medium text-transparent',
          style.text
        )}
      >
        {status}
      </span>
    </div>
  )
}
