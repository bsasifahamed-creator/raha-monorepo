'use client'

import dynamic from 'next/dynamic'
import { useParams } from 'next/navigation'

import customers from '@/api/customers'
import Tabs from '@/components/tabs/Tabs'
import { useProfileGETFetch } from '@/hooks/useFetch'
import PageLoader from '@/components/loaders/PageLoader'
import PageHeader from '@/components/layout/page/PageHeader'
import BackToPage from '@/components/layout/page/BackToPage'
import PageContent from '@/components/layout/page/PageContent'
import PageWrapper from '@/components/layout/page/PageWrapper'
import ProfileDetailCard from '@/components/pages/customer/ProfileCard'
const PlanHistoryTable = dynamic(
  () => import('@/components/pages/customer/tabs/PlanHistoryTable'),
  { ssr: false }
)
const VisitHistoryTable = dynamic(
  () => import('@/components/pages/customer/tabs/VisitHistoryTable'),
  { ssr: false }
)

const CustomerDetailPage = () => {
  const { id } = useParams()

  const [isLoading, customerDetailData] = useProfileGETFetch({
    endpointURL: customers.details,
    requestBody: { id },
    formatResponseCallback: ({ data }) => data
  })

  const CUSTOMER_DETAIL_TABS = [
    {
      title: 'Plan History',
      tabkey: 'planHistory',
      component: PlanHistoryTable
    },
    {
      title: 'Visit History',
      tabkey: 'visitHistory',
      component: VisitHistoryTable
    }
  ]

  return (
    <PageWrapper>
      <PageHeader title='Customer' />
      <PageContent>
        <BackToPage />
        <PageLoader isLoading={isLoading}>
          <ProfileDetailCard data={customerDetailData} />
          <Tabs tabs={CUSTOMER_DETAIL_TABS} />
        </PageLoader>
      </PageContent>
    </PageWrapper>
  )
}

export default CustomerDetailPage
