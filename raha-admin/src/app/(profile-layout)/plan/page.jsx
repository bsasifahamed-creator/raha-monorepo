'use client'

import { useRouter } from 'next/navigation'

import plan from '@/api/plan'
import { useProfileGETFetch } from '@/hooks/useFetch'
import PageLoader from '@/components/loaders/PageLoader'
import CardHolder from '@/components/pages/plan/CardHolder'
import PageHeader from '@/components/layout/page/PageHeader'
import CardWrapper from '@/components/pages/plan/CardWrapper'
import PageContent from '@/components/layout/page/PageContent'
import PageWrapper from '@/components/layout/page/PageWrapper'

export default function page() {
  const router = useRouter()

  const [isLoading, plans] = useProfileGETFetch({
    endpointURL: plan.list
  })

  const handleClick = (id) => {
    router.push(`/plan/detail/${id}`)
  }

  return (
    <PageWrapper>
      <PageHeader title={'Plan'} />
      <PageContent>
        <PageLoader isLoading={isLoading}>
          <CardWrapper>
            {plans?.data
              .map((plan) => (
                <CardHolder
                  name={plan.name}
                  key={plan._id}
                  onClick={() => handleClick(plan._id)}
                />
              ))
              .reverse()}
          </CardWrapper>
        </PageLoader>
      </PageContent>
    </PageWrapper>
  )
}
