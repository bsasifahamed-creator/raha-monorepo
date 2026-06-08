import plan from '@/api/plan'
import customer from '@/api/customer'
import plan_benefit from '@/api/plan_benefit'
import MemberCTASection from '@/components/member/MemberCTASection'
import MemberHeaderSection from '@/components/member/MemberHeaderSection'
import MemberOverviewSection from '@/components/member/MemberOverviewSection'
import MemberBenefitsSection from '@/components/member/MemberBenefitsSection'
import MemberPartnerListingSection from '@/components/member/MemberPartnerListingSection'
import {
  makeServerSideGeneralGETCall,
  makeServerSideProfileGETCall
} from '@/helpers/api/api-call-handlers-server'

export default async function MemberDashboard({ searchParams }) {
  const { responseData: customerData } = await makeServerSideProfileGETCall({
    urlPath: customer.detail
  })

  const planId = customerData?.data?.activePlan?.plan || ''

  const { responseData: planBenefitData } = await makeServerSideGeneralGETCall({
    urlPath: plan_benefit.list,
    reqBody: { planId },
    skipFlag: !planId
  })

  const { responseData: plansList } = await makeServerSideGeneralGETCall({
    urlPath: plan.list
  })

  const plansListData = plansList?.data

  return (
    <section className='flex flex-col gap-10 lg:gap-14'>
      <MemberHeaderSection />
      <MemberOverviewSection
        customerData={customerData?.data}
        plansList={plansListData}
      />
      {planId && (
        <>
          <MemberPartnerListingSection
            searchParams={searchParams}
            planId={planId}
          />
          {planBenefitData?.totalCount > 0 && (
            <MemberBenefitsSection
              categoryBenefitData={planBenefitData?.data}
            />
          )}
        </>
      )}
      <MemberCTASection />
    </section>
  )
}
