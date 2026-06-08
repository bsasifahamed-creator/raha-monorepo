'use client'

import { cn } from '@/utils/class-utils'

export default function CardWrapper({ children, className }) {
  return (
    <div className={cn('grid grid-cols-3 gap-4.5', className)}>{children}</div>
  )
}
