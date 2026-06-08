import PlanCard from './PlanCard'
import FadeUpSection from '../core/FadeUpAnimation'
import SectionHeading from '../core/SectionHeading'

export default function PlanListingSection({ plans }) {
  const planUIInfo = {
    Core: {
      image: '/assets/dynamic/images/plan-card-img-core.webp',
      benefits: [
        'Complimentary dental scaling & polishing (once yearly)',
        'Free eye test + blue-light strain assessment & Optical discounts',
        'Basic wellness screening (BP, BMI, glucose / cholesterol)',
        'Vitamin D awareness check',
        'One free teleconsultation per year',
        'Care coordinator : Your personalized concierge to navigate the healthcare journey ',
        'Welcome wellness kit (vitamins / immunity pack – AED 5 co-pay from member'
      ]
    },
    Pulse: {
      image: '/assets/dynamic/images/plan-card-img-pulse.webp',
      note: 'Includes all core benefits.',
      highlightLabel: 'Most Popular',
      benefits: [
        'Everything in Core, plus movement, performance & mental edge.',
        'Advanced body composition & metabolic age analysis',
        'Assisted stretching & mobility resets',
        'Sports massage & physio discovery sessions',
        'Teen mental fitness orientation (non-clinical)',
        'Home physio & sample collection discounts'
      ]
    },
    Zenith: {
      image: '/assets/dynamic/images/plan-card-img-zenith.webp',
      note: 'Includes all core + pulse Benefits.',
      // highlightLabel:'Customize Your Plan',
      badge: 'Our Premium Wallet',
      benefits: [
        'Everything in Pulse, plus status, aesthetics, access & concierge-level care + Samaa Wallet',
        'OligoScan mineral & heavy-metal balance assessment',
        'Complimentary dermatology consultation',
        'Red-light therapy & IV recovery privileges',
        'Tele-geriatric consultation',
        'Chronic care lifestyle support',
        'Women’s postpartum wellbeing pathway'
      ]
    }
  }

  const plansData = plans
    ?.map((plan) => ({
      ...plan,
      ...planUIInfo[plan.name]
    }))
    .reverse()

  return (
    <section className='mx-2'>
      <div className="rounded-3xl border border-white/15 bg-[url('/assets/images/home-planlisting-section-bg.webp')] bg-cover bg-bottom bg-no-repeat pt-8 pb-4 sm:pt-10 md:pb-0 lg:pt-16">
        <div className='container'>
          <div
            id='plans-section'
            className='flex flex-col gap-6 md:gap-8 lg:gap-10 xl:gap-14 2xl:gap-16'
          >
            <FadeUpSection className='h-full w-full'>
              <SectionHeading className='md:w-7/12 xl:w-8/12'>
                Pick a plan that's tailored to your lifestyle.
              </SectionHeading>
            </FadeUpSection>
            <div className='grid grid-cols-12 gap-2 md:gap-4'>
              {plansData?.map((plan, index) => (
                <div key={index} className='col-span-12 md:col-span-4'>
                  <FadeUpSection className='h-full w-full'>
                    <PlanCard {...plan} />
                  </FadeUpSection>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
