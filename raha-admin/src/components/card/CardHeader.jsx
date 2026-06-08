import { cn } from '@/utils/class-utils'
import React from 'react'

const CardHeader = ({ className, title, children }) => {
  return (
    <div className={cn('font-semibold text-base text-primary_text', className)}>
      {children || title}
    </div>
  )
}

export default CardHeader
