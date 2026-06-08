import FadeUpSection from '../core/FadeUpAnimation'
import SectionHeading from '../core/SectionHeading'

const howItWorksCards = [
  {
    step: '01',
    title: 'Choose Your plan',
    description:
      'Select from Core, Pulse, or Zenith — each crafted for different lifestyles and savings goals.'
  },
  {
    step: '02',
    title: 'Get Your Digital Card',
    description: 'Instantly receive your Raha card on WhatsApp or email.'
  },
  {
    step: '03',
    title: 'Enjoy Instant Savings',
    description:
      'Show your card or scan QR at partner outlets and get instant discounts,no paperwork, no claims.'
  },
  {
    step: '04',
    title: 'Track & Save More',
    description:
      'Use our member dashboard to discover new offers and see your total savings grow.'
  }
]
export default function HowItWorksSection() {
  return (
    <section>
      <div className='container'>
        <div className='flex flex-col gap-4 sm:gap-8'>
          <FadeUpSection>
            <SectionHeading>Simple, Smart, Seamless.</SectionHeading>
          </FadeUpSection>
          <div className='grid grid-cols-12 gap-2 lg:gap-4'>
            {howItWorksCards.map(({ step, title, description }, index) => (
              <div key={index} className='col-span-6 md:col-span-3'>
                <FadeUpSection className='h-full w-full'>
                  <div className='group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10'>
                    <div className="flex flex-col items-center justify-center gap-3 bg-[linear-gradient(180deg,rgba(0,0,0,0)_0%,#000000_100%),url('/assets/images/how-it-works-card-bg.webp')] bg-cover bg-center py-8 lg:py-10 xl:py-12.5 px-2 sm:px-5 md:gap-[18px]">
                      <div className='inline-flex aspect-square w-[48px] items-center justify-center rounded-full border border-[#FFFFFF47] bg-[#FFFFFF21] shadow-[0px_7px_10px_0px_#0000004D] backdrop-blur-2xl duration-300 group-hover:translate-y-[8px] sm:w-[60px] md:w-[70px] lg:w-[82px]'>
                        <h2 className='font-cygre-semibold bg-gradient-to-b from-[#FFFFFF] to-[#C464D5] bg-clip-text text-2xl leading-[1.2] font-semibold text-transparent sm:text-3xl md:text-4xl lg:text-[38px] mt-1 sm:mt-1.5'>
                          {step}
                        </h2>
                      </div>

                      <h2 className='font-cygre-semibold text-center leading-[1.2] text-white lg:w-10/12 text-xl xl:w-8/12 xl:text-[22px] 2xl:w-10/12 2xl:text-2xl min-h-[2lh]'>
                        {title}
                      </h2>
                    </div>

                    <p className='font-cygre-book inline-flex items-end p-4 pt-0 text-[#9A9A9A] text-sm xl:text-[13px] 2xl:text-sm'>
                      {description}
                    </p>
                  </div>
                </FadeUpSection>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
