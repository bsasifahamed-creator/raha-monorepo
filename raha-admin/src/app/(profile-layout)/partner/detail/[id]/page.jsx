'use client'
import { useParams } from 'next/navigation'
import partner from '@/api/partner'
import { useProfileGETFetch } from '@/hooks/useFetch'
import PageLoader from '@/components/loaders/PageLoader'
import PageHeader from '@/components/layout/page/PageHeader'
import BackToPage from '@/components/layout/page/BackToPage'
import PageContent from '@/components/layout/page/PageContent'
import PageWrapper from '@/components/layout/page/PageWrapper'
import PartnerDetailCard from '@/components/pages/partner/PartnerDetailCard'

const Index = () => {
  const { id } = useParams()

  const [loading, partnerDetail] = useProfileGETFetch({
    endpointURL: partner.detail,
    requestBody: { id },
    formatResponseCallback: ({ data }) => data
  })

  return (
    <PageWrapper>
      <PageHeader title={'Partner'}></PageHeader>
      <PageContent>
        <BackToPage />
        <PageLoader isLoading={loading}>
          <div className='flex w-full items-center gap-2 rounded-xl  shadow-md'>
            {!loading && <PartnerDetailCard data={partnerDetail} />}
          </div>
        </PageLoader>
      </PageContent>
    </PageWrapper>
  )
}

export default Index
