'use client'

import Counts from '@/components/pages/dashboard/Counts'
import PageHeader from '@/components/layout/page/PageHeader'
import PageContent from '@/components/layout/page/PageContent'
import PageWrapper from '@/components/layout/page/PageWrapper'
import LineChart from '@/components/pages/dashboard/LineChart'
import DonutChart from '@/components/pages/dashboard/DonutChart'
import SummaryTable from '@/components/pages/dashboard/SummaryTable'

export default function Page() {
  return (
    <PageWrapper>
      <PageHeader title='Dashboard' />
      <PageContent className='gap-2'>
        <Counts />

        <div className='grid grid-cols-1 gap-2 xl:grid-cols-2'>
          <LineChart />
          <DonutChart />
        </div>
        <SummaryTable />
      </PageContent>
    </PageWrapper>
  )
}
