'use client'

import React from 'react'
import { cn } from '@/utils/class-utils'
import GetPlanCard from '@/components/card/PlanCard'

export default function CardHolder({ name, className, onClick }) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'cursor-pointer rounded-[16px] border border-[#DFDFDF] p-[8px] shadow',
        'transition-all duration-200',
        'hover:border-gray-300 hover:bg-gray-50 hover:shadow-lg',
        className
      )}
    >
      <GetPlanCard name={name} />
    </div>
  )
}
