'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'

import { cn } from '@/lib/utils'
import { formatMonthlyPrice } from '@/utils/string-utils'

export const PlanUpgradeHighlight = ({
  isTopTier,
  upgradePlan,
  billingPeriod = 'month', // 'month' | 'year',
  remainingAmount,
  onPayMoreClick,
  className
}) => {
  const router = useRouter()
  const normalizedUpgradeAmount = Number(upgradePlan?.amount)
  const hasInvalidUpgradeAmount = Number.isNaN(normalizedUpgradeAmount)

  // if (hasInvalidUpgradeAmount) {
  //   console.error('PlanUpgradeHighlight: upgradePlan.amount is NaN', {
  //     amount: upgradePlan?.amount,
  //     planName: upgradePlan?.name,
  //     billingPeriod
  //   })
  // }

  if (isTopTier) {
    return (
      <div className='flex w-fit items-center gap-2 rounded-[5px] bg-[#50FF7F]/17 px-1.5 py-1'>
        <Image
          src='/assets/icons/green-check-fill-icon.png'
          alt='Green Check'
          width={14}
          height={14}
        />
        <span
          className={cn(
            'font-cygre-medium text-sm text-[#33FF69] md:text-base',
            className
          )}
        >
          Best plan for maximum value.
        </span>
      </div>
    )
  }

  if (remainingAmount && remainingAmount > 0) {
    return (
      <div className='flex flex-col gap-1.5'>
        <div className='font-cygre-semibold text-xs text-white/49'>
          Pay <span className='text-[#F0C804]'>AED {remainingAmount}</span> more
          to
        </div>
        <span
          onClick={onPayMoreClick}
          className={cn(
            'font-cygre-extrabold w-fit cursor-pointer rounded border border-dashed border-white/58 bg-gradient-to-r from-[#12A8F3] via-[#1E5EE9] to-[#443BDE] px-2 py-[7px] text-white',
            className
          )}
        >
          Unlock {upgradePlan?.name} Benefits.
        </span>
      </div>
    )
  }

  return (
    <div
      onClick={() => router.push(`/plans/${upgradePlan?.name?.toLowerCase()}`)}
      className={cn(
        'font-cygre-extrabold w-fit cursor-pointer rounded border border-dashed border-white/58 bg-gradient-to-r from-[#12A8F3] via-[#1E5EE9] to-[#443BDE] px-2 py-[7px] text-xs text-white transition-all duration-200 ease-out [text-shadow:0px_2px_3px_rgba(0,0,0,0.36)] hover:scale-[1.01] active:scale-[0.98] active:shadow-none sm:text-sm md:text-base',
        className
      )}
    >
      Pay{' '}
      {billingPeriod === 'month'
        ? formatMonthlyPrice(hasInvalidUpgradeAmount ? 0 : normalizedUpgradeAmount)
        : `AED ${hasInvalidUpgradeAmount ? 0 : normalizedUpgradeAmount}`}
      /{billingPeriod} to{' '}
      <span className='text-[#16FF5C]'>
        Unlock {upgradePlan?.name} Benefits.
      </span>
    </div>
  )
}
