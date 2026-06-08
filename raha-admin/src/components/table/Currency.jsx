import { DEFAULT_CURRENCY } from '@/constants/app/constants'
import { cn } from '@/utils/class-utils'
import React from 'react'

const Currency = ({ className, amount, isNegative }) => {
  return (
    <div
      className={cn(
        'flex items-center gap-1 text-xs text-[#535C79] font-medium',
        className
      )}
    >
      {isNegative !== undefined && <div>{isNegative ? '-' : '+'}</div>}
      {amount && <div> {DEFAULT_CURRENCY}</div>}
      <div>{amount}</div>
    </div>
  )
}

export default Currency
