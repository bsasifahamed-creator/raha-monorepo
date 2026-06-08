import { cn } from '@/utils/class-utils'
import { formatDate } from '@/utils/dateUtils'
import React from 'react'

const DateTime = ({ dateString, dateFiledClass, timeFieldClass }) => {
  return (
    dateString && (
      <div className="flex flex-col">
        <span className={cn('font-medium', dateFiledClass)}>
          {formatDate(dateString)}
        </span>
        <span className={cn('text-[10px] text-secondary_text', timeFieldClass)}>
          {formatDate(dateString, 'hh:mm A')}
        </span>
      </div>
    )
  )
}

export default DateTime
