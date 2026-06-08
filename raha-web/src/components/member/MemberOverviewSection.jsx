import Image from 'next/image'
import { cn } from '@/lib/utils'
import MainButton from '../core/MainButton'
import FadeUpSection from '../core/FadeUpAnimation'
import DynamicPlanCard from '../common/DynamicPlanCard'
import BuyPlanModal from '../modals/buy-plan/BuyPlanModal'
import DownloadCardButton from './DownloadCardButton'
import { PlanUpgradeHighlight } from '../core/PlanUpgradeHighlight'
import {
  getDifferenceInDays,
  getRelativeDayString
} from '@/utils/date-utils'

const RENEWAL_WINDOW_DAYS = 30

export default async function MemberOverviewSection({
  customerData,
  plansList
}) {
  const activePlan = customerData?.activePlan || {}
  const hasPlan = Boolean(activePlan?.name)

  const expiryText = hasPlan ? getRelativeDayString(activePlan?.endDate) : ''
  const isExpired = hasPlan && expiryText.includes('ago')

  const daysLeft = hasPlan
    ? getDifferenceInDays(activePlan?.endDate, new Date())
    : null
  const showRenewButton = daysLeft !== null && daysLeft <= RENEWAL_WINDOW_DAYS

  const tier = plansList?.find((plan) => plan._id === activePlan?.plan)?.tier

  const isTopTier = tier === 3
  const nextTier = tier === 1 ? 2 : 3
  const upgradePlan = plansList?.find((plan) => plan.tier === nextTier)

  return (
    <section className='container' id='overview'>
      <div className='rounded-2xl bg-[#222222] p-4 sm:p-6 lg:p-8'>
        <div className='grid grid-cols-12 gap-4 md:gap-x-8 lg:gap-4'>
          <div
            className={cn(
              'order-1 col-span-12 md:order-none',
              hasPlan && 'md:col-span-5 lg:col-span-6'
            )}
          >
            <FadeUpSection className='h-full'>
              <div
                className={cn(
                  'flex h-full flex-col items-start justify-between gap-6 md:gap-5',
                  !hasPlan && 'items-center'
                )}
              >
                <div className='flex flex-col gap-4 md:gap-6 2xl:gap-8'>
                  {hasPlan && (
                    <div className='flex items-center gap-2'>
                      <Image
                        src='/assets/icons/tick-active-icon.svg'
                        alt='Active'
                        width={20}
                        height={20}
                        className='h-auto w-5'
                      />
                      <span className='font-cygre-medium text-sm text-[#7CFF9F] lg:text-base'>
                        Active
                      </span>
                    </div>
                  )}
                  <div
                    className={cn(
                      'flex flex-col gap-1.5',
                      !hasPlan && 'py-[130px]'
                    )}
                  >
                    <h1
                      className={cn(
                        'font-cygre-semibold text-xl leading-[1.2] text-white lg:text-2xl',
                        !hasPlan && 'text-center'
                      )}
                    >
                      {hasPlan ? activePlan?.name : 'No Active Plan'}
                    </h1>
                    <p className='font-cygre-semibold text-sm leading-[1.2] text-white/40 lg:text-base'>
                      {hasPlan
                        ? `Your ${activePlan?.name} plan is currently active.`
                        : `You don't have any active plan.`}
                    </p>
                  </div>
                </div>

                {hasPlan && (
                  <DownloadCardButton imageUrl={activePlan?.cardImageUrl} >
                    Download Your Digital Card
                  </DownloadCardButton>
                )}

                {hasPlan && (
                  <div className='flex flex-col items-start gap-2'>
                    <p className='font-cygre-book text-sm text-white/70 lg:text-base'>
                      {isExpired ? 'Expired ' : 'Expiry in '}
                      <span className='font-cygre-medium'>{expiryText}</span>
                    </p>
                    <div className='flex flex-wrap items-center gap-3 sm:flex-nowrap'>
                      {showRenewButton && (
                        <BuyPlanModal
                          buttonText='Renew'
                          planId={activePlan?.plan}
                        />
                      )}

                      <PlanUpgradeHighlight
                        isTopTier={isTopTier}
                        upgradePlan={upgradePlan}
                        billingPeriod='year'
                      />
                    </div>
                  </div>
                )}
              </div>
            </FadeUpSection>
          </div>

          {hasPlan && (
            <div className='col-span-12 md:col-span-7 lg:col-span-6 xl:col-start-8'>
              <FadeUpSection className='h-full w-full'>
                <DynamicPlanCard cardBgSrc={activePlan?.cardImageUrl} />
              </FadeUpSection>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
