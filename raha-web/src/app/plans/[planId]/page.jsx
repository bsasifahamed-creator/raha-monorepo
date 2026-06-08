import plan from '@/api/plan'
import SupportSection from '@/components/plan-detail/SupportSection'
import MorePlansSection from '@/components/plan-detail/MorePlansSection'
import PlanBenefitSection from '@/components/plan-detail/PlanBenefitSection'
import PlanDetailPageBanner from '@/components/plan-detail/PlanDetailPageBanner'
import { makeServerSideGeneralGETCall } from '@/helpers/api/api-call-handlers-server'
import plan_benefit from '@/api/plan_benefit'

const PLAN_TIER = {
  core: 1,
  pulse: 2,
  zenith: 3
}

export default async function PlanDetailPage({ params }) {
  const planName = await params?.planId
  const tier = PLAN_TIER[planName]

  const { responseData: planDetails } = await makeServerSideGeneralGETCall({
    urlPath: plan.detail,
    reqBody: { tier }
  })

  const { responseData: plansList } = await makeServerSideGeneralGETCall({
    urlPath: plan.list
  })

  const { responseData: benefitsData } = await makeServerSideGeneralGETCall({
    urlPath: plan_benefit.list,
    reqBody: { planId: planDetails?.data._id }
  })

  const planDetailData = planDetails?.data
  const plansListData = plansList?.data
  const categoryBenefitData = benefitsData?.data
  return (
    <div className='section-layout-gap'>
      <PlanDetailPageBanner
        benefitsData={categoryBenefitData.flatMap((eachData) =>
          eachData?.benefits.map((item) => item.name)
        )}
        plansList={plansListData}
        {...planDetailData}
      />
      <PlanBenefitSection
        categoryBenefitData={categoryBenefitData}
        planId={planDetailData?._id}
        planName={planDetailData?.name}
      />
      <SupportSection />
      <MorePlansSection currentPlanId={planDetailData?._id} />
    </div>
  )
}
