import { cn } from '@/utils/class-utils'
import React from 'react'
import PageLoaderIcon from '../Icons/PageLoaderIcon'

export default function PageLoader({
  isLoading = false,
  children,
  loadingText = 'Loading',
  className
}) {
  return (
    <>
      {isLoading ? (
        <div
          className={cn(
            'h-full flex items-center justify-center grow',
            className
          )}
        >
          <div className="w-fit shadow-[0_0_4px_0_#03A5E2] py-3 px-4 text-[#006F9A] rounded-[13px] font-medium text-[16px] flex gap-2">
            {loadingText && <div>{loadingText}</div>}
            <PageLoaderIcon className={'animate-spin'} />
          </div>
        </div>
      ) : (
        children
      )}
    </>
  )
}
