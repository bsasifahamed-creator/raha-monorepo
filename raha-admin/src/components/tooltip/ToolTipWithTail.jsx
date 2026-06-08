import React from 'react'
import Tooltip from './Tooltip'
import { cn } from '@/utils/class-utils'
import { TOOLTIP_SIDES } from '@/constants/tooltip/tooltip-constants'

export default function ToolTipWithTail({ children, content, className }) {
  return (
    <Tooltip
      showTail
      className={cn(
        'bg-white rounded-[7px] p-2 border border-[#F0F0F0] shadow-[0px_6px_10px_4px_rgba(0,0,0,0.15),_0px_2px_3px_rgba(0,0,0,0.06)]',
        // 'bg-primary_text rounded-[7px] p-2 border border-[#F0F0F0] shadow-[0px_6px_10px_4px_rgba(0,0,0,0.15),_0px_2px_3px_rgba(0,0,0,0.06)]',
        className
      )}
      // offset={40}
      content={content}
      tailClassName="bg-white"
    >
      {children}
    </Tooltip>
  )
}
