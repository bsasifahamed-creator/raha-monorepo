import AboutBanner from '@/components/about/AboutBanner'
import AboutSection from '@/components/about/AboutSection'
import AboutWhatMakesUsDifferentSection from '@/components/about/AboutWhatMakesUSDifferentSection'
import VisionMissionSection from '@/components/about/VisionMissionSection'
import PartnersListingSection from '@/components/common/PartnersListingSection'
import TestimonialSection from '@/components/common/TestimonialSection'

export default function About() {
  return (
    <div className='section-layout-gap'>
      <AboutBanner />
      <VisionMissionSection />
      <AboutSection />
      <AboutWhatMakesUsDifferentSection />
      <PartnersListingSection />
      <TestimonialSection />
    </div>
  )
}
