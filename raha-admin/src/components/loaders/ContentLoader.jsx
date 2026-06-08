import React from 'react'
import PageLoaderIcon from '../Icons/PageLoaderIcon'
import { cn } from '@/utils/class-utils'

export default function ContentLoader({ ref, loadingText = 'Loading', iconClassName, className }) {
  return (
    <div
      ref={ref}
      className={cn("py-3 px-4 text-[#006F9A] rounded-[13px] font-medium text-[16px] flex gap-2", className)}
    >
      {loadingText && <div>{loadingText}</div>}
      <PageLoaderIcon className={cn('animate-spin', iconClassName)} />
    </div>
  )
}
