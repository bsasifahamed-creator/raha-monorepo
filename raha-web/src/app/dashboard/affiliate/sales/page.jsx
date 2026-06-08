import React from 'react'
import { cookies } from 'next/headers'

import plan_purchase from '@/api/plan_purchase'
import { USER_ROLE } from '@/constants/app-constants'
import { userRoleKey } from '@/constants/api-constants'
import DashboardHeaderSection from '@/components/core/DashboardHeaderSection'
import { makeServerSideProfileGETCall } from '@/helpers/api/api-call-handlers-server'
import AffiliateSalesClient from '@/components/affiliate-dashboard/AffiliateSalesClient'
import AffiliateDashboardTabs from '@/components/affiliate-dashboard/AffiliateDashboardTabs'

export default async function page({ searchParams }) {
  const cookieStore = await cookies()
  const userRole = cookieStore.get(userRoleKey).value

  const page = Number(searchParams?.page) || 1
  const skip = (page - 1) * 10

  const { responseData: salesData } = await makeServerSideProfileGETCall({
    urlPath: plan_purchase.list,
    reqBody: { skip },
    urlPrefix: USER_ROLE[userRole]
  })

  const sales = salesData?.data
  const totalCount = salesData?.totalCount
  const uniqueUsers = salesData?.uniqueUsers

  return (
    <div className='flex flex-col gap-10 lg:gap-12'>
      <DashboardHeaderSection
        title='Affiliate Dashboard'
        description='Track sales, renewals and share plan details.'
      >
        <AffiliateDashboardTabs />
      </DashboardHeaderSection>

      <AffiliateSalesClient
        initialSales={sales}
        initialTotalCount={totalCount}
        initialUniqueUsers={uniqueUsers}
      />
    </div>
  )
}
