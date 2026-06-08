import React from 'react'
import { cn } from '@/lib/utils'

const DashboardTabButton = ({ children, isActive, className, onClick }) => {
  return (
    <div
      onClick={onClick}
      className={cn(
        'font-cygre-medium cursor-pointer rounded-[40px] border px-5 py-2 text-sm text-nowrap transition-all duration-300 lg:text-base',

        isActive
          ? 'border-white/30 bg-[linear-gradient(180deg,rgba(255,244,40,0.3)_0%,rgba(255,244,40,0.11)_100%)] [background-clip:padding-box] text-white'
          : 'border-white/10 bg-linear-to-b from-white/5 from-0% to-white/10 to-100% text-[#B9B9B9] hover:text-white',
        className
      )}
    >
      {children}
    </div>
  )
}

export default DashboardTabButton
