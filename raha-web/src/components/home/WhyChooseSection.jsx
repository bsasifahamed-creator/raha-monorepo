import Image from 'next/image'
import ListTwoLine from '../core/ListTwoLine'
import FadeUpSection from '../core/FadeUpAnimation'
import SectionHeading from '../core/SectionHeading'
import MilestonesSection from './MilestonesSection'

const featureListings = [
  {
    title: 'Care beyond Health',
    description: 'From clinics to cafes, your every need meets convenience'
  },
  {
    title: 'One Wallet, Infinite Possibilities',
    description: 'Your gateway to wellness, lifestyle and more, all in one'
  },
  {
    title: 'Effortless Experience',
    description: 'A digital wallet that does the thinking for you.'
  },
  {
    title: 'Partners You’ll Love',
    description:
      'Curated providers who share our passion for quality and value.'
  },
  {
    title: 'Always Evolving',
    description: 'As your lifestyle grows, so do our offerings.'
  }
]

export default function WhyChooseSection() {
  return (
    <div className='mx-2 flex flex-col gap-0'>
      <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-black bg-cover bg-right bg-no-repeat">
        <div className='container'>
          <div className='grid grid-cols-12 gap-2 lg:gap-4'>
            <div className='col-span-12 lg:col-span-5 xl:col-span-6'>
              <div className='flex flex-col gap-8 lg:gap-16 xl:gap-18 2xl:gap-20 pt-14 pb-0 lg:py-14 xl:py-20'>
                <FadeUpSection>
                  <SectionHeading>
                    Belong to the New Code of Living
                  </SectionHeading>
                </FadeUpSection>
                <FadeUpSection>
                  <div className='flex flex-col gap-4'>
                    {featureListings.map((item, index) => (
                      <ListTwoLine
                        key={index}
                        title={item.title}
                        description={item.description}
                      />
                    ))}
                  </div>
                </FadeUpSection>
              </div>
            </div>
          </div>
        </div>

        <div className='flex justify-end'>
          <Image
            src='/assets/images/why-choose-image.webp'
            alt='Raha Benefits'
            width={900}
            height={900}
            className='bottom-0 right-0 mt-8 h-full w-auto lg:absolute lg:mt-0 lg:-right-36 2xl:-right-9'
            // className='bottom-0 mt-8 h-full w-auto lg:-right-16 lg:absolute xl:right-0 lg:mt-0'
          />
        </div>
      </div>
      <div className='-mt-5 md:-mt-[46px]'>
        <MilestonesSection />
      </div>
    </div>
  )
}
