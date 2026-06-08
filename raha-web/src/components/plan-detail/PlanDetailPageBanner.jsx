import MainButton from '../core/MainButton'
import BannerBadge from '../core/BannerBadge'
import BannerHeading from '../core/BannerHeading'
import ListSingleLine from '../core/ListSingleLine'
import { formatMonthlyPrice } from '@/utils/string-utils'
import BuyPlanModal from '../modals/buy-plan/BuyPlanModal'
import { PlanUpgradeHighlight } from '../core/PlanUpgradeHighlight'
import { renderRichContent } from '@/utils/render-content-utils'

export default function PlanDetailPageBanner({
  _id: planId,
  name,
  amount,
  tier,
  plansList,
  benefitsData
}) {
  const getRandomItems = (arr, count) =>
    [...arr].sort(() => 0.5 - Math.random()).slice(0, count)

  const benefitsList =
    tier === 1
      ? getRandomItems(benefitsData, 3)
      : [
          tier === 2 ? 'All Core benefits + ' : 'All Pulse benefits',
          ...getRandomItems(benefitsData, 2)
        ]
  const descriptionsList = {
    1: {
      heading: 'Everyday Access. Everyday Wins',
      subHeading: 'Mass adoption | High usage | Instant gratification',
      description:
        'This is the <span class="font-cygre-semibold">“why would I NOT have this?”</span> plan.'
    },
    2: {
      heading: 'For the Active. The Curious. The Always-On.',
      subHeading: 'Fitness lovers | Weekend warriors | Experience seekers',
      description:
        'Everything in <span class="font-cygre-semibold">Core</span> , plus <span class="font-cygre-semibold">movement, performance & mental edge</span> '
    },
    3: {
      heading: 'Privilege. Precision. Peak Living.',
      subHeading: 'Executives | HNWIs | Families | “Only the best” crowd',
      description:
        'Everything in <span class="font-cygre-semibold">Pulse</span> , plus <span class="font-cygre-semibold">status, aesthetics, access & concierge-level care + Samaa Wallet</span>'
    }
  }

  const isTopTier = tier === 3
  const nextTier = tier === 1 ? 2 : 3
  const upgradePlan = plansList?.find((plan) => plan.tier === nextTier)
  const planDescription = descriptionsList[tier]
  return (
    <section className="border-b border-white/10 bg-[url('/assets/images/plan-page/plan-detail-page-banner-bg.webp')] bg-cover bg-center bg-no-repeat">
      <div className='container'>
        <div className='inner-page-banner flex items-center'>
          <div className='grid w-full grid-cols-12 gap-y-6 md:gap-4'>
            <div className='col-span-12 md:col-span-7 xl:col-span-8'>
              <div className='flex h-full flex-col items-start justify-between'>
                <div className='flex flex-col items-start md:gap-5'>
                  <div className='flex flex-col items-start gap-5 md:gap-2'>
                    <BannerBadge text='Most benefits' />
                    <BannerHeading className='xl:w-8/12'>{name}</BannerHeading>
                  </div>
                  <div className='mb-2 flex flex-col gap-2 text-white/60 md:mb-0'>
                    <h2 className='font-cygre-semibold text-lg lg:mb-4 lg:w-full lg:text-xl xl:text-2xl'>
                      {planDescription.heading}
                    </h2>
                    <p className='font-cygre-semibold text-md lg:w-full lg:text-lg xl:text-xl'>
                      {planDescription.subHeading}
                    </p>
                    <p className='font-cygre-book text-md lg:w-full lg:text-lg xl:text-xl'>
                      {renderRichContent(planDescription.description)}
                    </p>
                  </div>
                </div>
                <div className='hidden md:block'>
                  <PlanUpgradeHighlight
                    isTopTier={isTopTier}
                    upgradePlan={upgradePlan}
                  />
                </div>
              </div>
            </div>
            <div className='col-span-12 md:col-span-5 xl:col-span-4'>
              <div className='flex w-full flex-col items-start gap-8 rounded-[12px] border border-white/10 bg-[#272727] p-4 lg:gap-10 lg:p-6 xl:gap-12'>
                <h2 className='font-cygre-semibold text-gold-gradient text-2xl sm:text-3xl lg:text-4xl xl:text-[38px] 2xl:text-[40px]'>
                  {formatMonthlyPrice(amount)}
                  <span className='ml-1 text-sm'>+ VAT/month</span>
                </h2>
                <div className='flex flex-col gap-2.5'>
                  {benefitsList.map((benefit, index) => (
                    <ListSingleLine key={index} text={benefit} />
                  ))}
                </div>
                <div className='flex w-full flex-col gap-2.5'>
                  <div className='flex w-full flex-col gap-2'>
                    <BuyPlanModal buttonText={`Buy ${name}`} planId={planId} />

                    <MainButton variant='secondary'>Compare Plans</MainButton>
                  </div>
                </div>
              </div>
            </div>

            <div className='col-span-12 md:hidden'>
              <PlanUpgradeHighlight
                isTopTier={isTopTier}
                upgradePlan={upgradePlan}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
