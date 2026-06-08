'use client'

import dynamic from 'next/dynamic'
import { cn } from '@/utils/class-utils'
import Tabs from '@/components/tabs/Tabs'
import PageLoader from '@/components/loaders/PageLoader'
import NoDataWrapper from '@/components/layout/page/NoDataWrapper'
const Benefits = dynamic(
  () => import('@/components/pages/plan/tabs/Benefits'),
  { ssr: false }
)
const Partners = dynamic(
  () => import('@/components/pages/plan/tabs/Partners'),
  { ssr: false }
)

export default function Content({
  benefits,
  planDetail: plans,
  className,
  selectedCategory
}) {
  const PLAN_DETAIL_TABS = [
    {
      title: 'Benefits',
      tabkey: 'benefits',
      component: Benefits
    },
    {
      title: 'Partners',
      tabkey: 'partners',
      component: Partners
    }
  ]

  return (
    <PageLoader>
      <NoDataWrapper />
      <div
        className={cn(
          'relative flex flex-1 flex-col gap-2 overflow-x-auto',
          className
        )}
      >
        <p className='font-semibold'>{selectedCategory?.label}</p>
        <Tabs
          tabs={PLAN_DETAIL_TABS}
          tabParams={{ plans, selectedCategory }}
          wrapperClassName='bg-[#F5F5F5]'
          className='gap-4.5'
        />
      </div>
    </PageLoader>
  )
}
