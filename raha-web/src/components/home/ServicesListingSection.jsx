import ServiceCarousel from './ServiceCarousel'
import FadeUpSection from '../core/FadeUpAnimation'
import SectionHeading from '../core/SectionHeading'
import SingleSideContainer from '../layout/SingleSideContainer'

export default function ServicesListingSection({ categories }) {
  return (
    <section>
      <div className='flex flex-col gap-4 sm:gap-8'>
        <div className='container'>
          <FadeUpSection>
            <SectionHeading className='md:w-7/12 2xl:w-7/12'>
              Explore What's Inside Your Lifestyle Wallet.
            </SectionHeading>
          </FadeUpSection>
        </div>
        <SingleSideContainer>
          <FadeUpSection>
            <ServiceCarousel categories={categories} />
          </FadeUpSection>
        </SingleSideContainer>
      </div>
    </section>
  )
}
