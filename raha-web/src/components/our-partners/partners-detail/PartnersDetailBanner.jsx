import ImageWithFallback from '@/components/core/image/ImageWithFallback'
import LocationIcon from '@/components/icons/LocationIcon'
import Image from 'next/image'

export default function PartnersDetailBanner({ partnerDetails }) {
  const planImageMap = {
    core: {
      src: '/assets/dynamic/images/plain-cards/core-card.webp',
      alt: 'Core Card'
    },
    pulse: {
      src: '/assets/dynamic/images/plain-cards/pulse-card.webp',
      alt: 'Pulse Card'
    },
    zenith: {
      src: '/assets/dynamic/images/plain-cards/zenith-card.webp',
      alt: 'Zenith Card'
    }
  }

  const selectedPlanKeys = new Set(
    (partnerDetails?.plans || [])
      .map((plan) => {
        const nameKey = (plan?.name || plan?.title || '').toLowerCase().trim()
        return planImageMap[nameKey] ? nameKey : null
      })
      .filter(Boolean)
  )

  const cardImages = ['core', 'pulse', 'zenith']
    .filter((planKey) => selectedPlanKeys.has(planKey))
    .map((planKey) => planImageMap[planKey])
  return (
    <section>
      <div className='container'>
        <div className='flex flex-col justify-between gap-8 rounded-2xl bg-[#222222] p-4 sm:gap-4 sm:p-6 md:flex-row lg:p-8'>
          <div className='order-1 flex flex-col justify-between gap-3 md:order-none'>
            <div className='flex flex-col gap-1'>
              <h2 className='font-cygre-medium text-2xl text-white sm:text-[28px] lg:text-3xl xl:text-4xl'>
                {partnerDetails.name}
              </h2>
              <a
                href='#'
                target='_blank'
                className='group flex items-center gap-1'
              >
                <LocationIcon
                  className='w-4 text-[#9C9C9C] duration-300 group-hover:text-[#D180FF]'
                  width={24}
                  height={24}
                />
                <span className='font-cygre-medium text-sm text-[#9C9C9C] duration-300 group-hover:text-[#D180FF] xl:text-base'>
                  {partnerDetails.address}
                </span>
              </a>
            </div>
            <div className='flex flex-col gap-1'>
              <h3 className='font-cygre-book text-xs text-white'>
                Available Plans
              </h3>
              <div className='flex gap-2'>
                {cardImages.map((card, index) => (
                  <div
                    key={index}
                    className='aspect-[103/65] h-auto w-[80px] overflow-hidden rounded-[3px]'
                  >
                    <Image
                      src={card.src}
                      width={1000}
                      height={1000}
                      className='h-full w-full object-cover'
                      alt={card.alt}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className='h-fit w-full max-w-full shrink-0 overflow-hidden rounded-[12px] md:w-80 lg:w-[400px]'>
            <ImageWithFallback
              src={partnerDetails.image}
              width={1000}
              height={1000}
              className='h-full w-full object-contain'
              alt='partner detail'
            />
          </div>
        </div>
      </div>
    </section>
  )
}
