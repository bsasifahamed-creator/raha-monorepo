import plan from '@/api/plan'
import PlanListingSection from '@/components/home/PlanListingSection'
import WalletBanner from '@/components/our-wallets/WalletBanner'
import { makeServerSideGeneralGETCall } from '@/helpers/api/api-call-handlers-server'

export default async function OurPartners({ searchParams }) {
  const { responseData: planList } = await makeServerSideGeneralGETCall({
    urlPath: plan.list
  })

  return (
    <div className='flex flex-col gap-2'>
      <WalletBanner />
      <PlanListingSection plans={planList?.data} />
    </div>
  )
}
