import plan from '@/api/plan'
import MorePlansCard from './MorePlanCard'
import FadeUpSection from '../core/FadeUpAnimation'
import SectionHeading from '../core/SectionHeading'
import { makeServerSideGeneralGETCall } from '@/helpers/api/api-call-handlers-server'

const planImageMap = {
  Core: '/assets/dynamic/images/moreplans-card-core-img.webp',
  Pulse: '/assets/dynamic/images/moreplans-card-pulse-img.webp',
  Zenith: '/assets/dynamic/images/moreplans-card-zenith-img.webp'
}

export default async function MorePlansSection({ currentPlanId }) {
  const { responseData } = await makeServerSideGeneralGETCall({
    urlPath: plan.list
  })

  const morePlans = responseData?.data
    ?.filter((plan) => plan._id !== currentPlanId)
    ?.map((plan) => ({ ...plan, imageSrc: planImageMap[plan.name] }))
    ?.reverse()

  return (
    <section>
      <div className='container'>
        <div className='flex flex-col gap-4 sm:gap-8'>
          <FadeUpSection>
            <SectionHeading>You might also like</SectionHeading>
          </FadeUpSection>

          <div className='grid grid-cols-12 gap-4'>
            {morePlans?.map((plan) => (
              <div key={plan._id} className='col-span-12 sm:col-span-6'>
                <FadeUpSection className='h-full'>
                  <MorePlansCard {...plan} />
                </FadeUpSection>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
