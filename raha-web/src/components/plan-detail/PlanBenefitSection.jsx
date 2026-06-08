import Image from 'next/image'
import BenefitsGroup from './BenefitsGroup'
import plan_benefit from '@/api/plan_benefit'
import FadeUpSection from '../core/FadeUpAnimation'
import SectionHeading from '../core/SectionHeading'

export default function PlanBenefitSection({ categoryBenefitData, planName }) {
  // const { responseData } = await makeServerSideGeneralGETCall({
  //   urlPath: plan_benefit.list,
  //   reqBody: { planId }
  // })

  // const categoryBenefitData = responseData?.data
  return (
    <section>
      <div className='container'>
        <div className='flex flex-col gap-6'>
          <FadeUpSection>
            <SectionHeading>Benefits</SectionHeading>
          </FadeUpSection>

          {categoryBenefitData?.map((eachData) => (
            <BenefitsGroup
              key={eachData?._id}
              category={eachData?.category?.name}
              benefits={eachData?.benefits}
            />
          ))}
        </div>
      </div>

      <FadeUpSection className='relative -z-1 sm:-mt-6 lg:-mt-12 xl:-mt-16 2xl:-mt-[88px]'>
        <Image
          src={`/assets/images/plan-page/${planName?.toLowerCase()}-plan-detail-page-img.webp`}
          width={2000}
          height={2000}
          className='h-auto w-full'
          alt='Plan Benefits'
        />
      </FadeUpSection>
    </section>
  )
}
