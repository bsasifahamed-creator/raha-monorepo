import { cn } from '@/utils/class-utils'
import React from 'react'

const DonutChartLoader = ({ className }) => {
  return (
    <div className={cn('p-10',className)}>
      <div
        className={cn('bg-slate-200 animate-pulse rounded-full p-12 h-full aspect-square', )}
      >
        <div className="bg-white rounded-full h-[100%] w-[100%]"></div>
      </div>
    </div>
  )
}

export default DonutChartLoader
