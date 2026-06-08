import plan from '@/api/plan'
import category from '@/api/category'
import CTABanner from '@/components/common/CTABanner'
import HomeBanner from '@/components/home/HomeBanner'
import JoinDamanSection from '@/components/home/JoinDamanSection'
import WhyChooseSection from '@/components/home/WhyChooseSection'
import HowItWorksSection from '@/components/home/HowItWorksSection'
import PlanListingSection from '@/components/home/PlanListingSection'
import TestimonialSection from '@/components/common/TestimonialSection'
import ServicesListingSection from '@/components/home/ServicesListingSection'
import PartnersListingSection from '@/components/common/PartnersListingSection'
import { makeServerSideGeneralGETCall } from '@/helpers/api/api-call-handlers-server'

export default async function Home() {
  const { responseData: planList } = await makeServerSideGeneralGETCall({
    urlPath: plan.list
  })

  const { responseData: categoryList } = await makeServerSideGeneralGETCall({
    urlPath: category.listGeneral
  })

  return (
    <div className='section-layout-gap'>
      <div className='flex flex-col gap-2'>
        <HomeBanner />
        <WhyChooseSection />
      </div>
      <HowItWorksSection />
      <PartnersListingSection />
      <PlanListingSection plans={planList?.data} />
      <ServicesListingSection categories={categoryList?.data} />
      <JoinDamanSection />
      <CTABanner />
      <TestimonialSection />
    </div>
  )
}
