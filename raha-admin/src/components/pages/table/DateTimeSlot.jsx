'use client'
import { cn } from '@/utils/class-utils'
import { formatDate, formatDateWithTodayTomorrow } from '@/utils/dateUtils'
import React, { useMemo } from 'react'

const DateTimeSlot = ({
  date,
  slot = { from: undefined, to: undefined },
  wrapperClassName,
  timeClassName
}) => {
  const formattedDate = useMemo(() => formatDateWithTodayTomorrow(date), [date])

  return (
    <div className={cn('flex flex-col', wrapperClassName)}>
      {date && <span className="text-xs">{formattedDate}</span>}
      {slot?.from && slot?.to && (
        <span className={cn("text-[10px] text-secondary_text", timeClassName)}>
          {formatDate(slot.from, 'hh:mm A')} -{' '}
          {formatDate(slot.to, 'hh:mm A')}
        </span>
      )}
    </div>
  )
}

export default DateTimeSlot
