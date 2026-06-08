import React from 'react'
import { cookies } from 'next/headers'

import dashboard from '@/api/dashboard'
import plan_purchase from '@/api/plan_purchase'
import { USER_ROLE } from '@/constants/app-constants'
import { userRoleKey } from '@/constants/api-constants'
import DashboardHeaderSection from '@/components/core/DashboardHeaderSection'
import { makeServerSideProfileGETCall } from '@/helpers/api/api-call-handlers-server'
import AffiliateDashboardTabs from '@/components/affiliate-dashboard/AffiliateDashboardTabs'
import AffiliateDashboardClient from '@/components/affiliate-dashboard/AffiliateDashboardClient'
import AffiliateHeaderSection from '@/components/affiliate-dashboard/AffiliateHeaderSection'

export default async function page() {
  const cookieStore = await cookies()
  const userRole = cookieStore.get(userRoleKey).value

  const { responseData: dashboardSummaryData } =
    await makeServerSideProfileGETCall({
      urlPath: dashboard.summary,
      urlPrefix: USER_ROLE[userRole]
    })

  const dashboardSummary = dashboardSummaryData?.data

  const { responseData: recentPurchasesData } =
    await makeServerSideProfileGETCall({
      urlPath: plan_purchase.list,
      urlPrefix: USER_ROLE[userRole],
      reqBody: { limit: 5 }
    })

  const recentPurchases = recentPurchasesData?.data

  const { responseData: monthlyTrendData } = await makeServerSideProfileGETCall(
    {
      urlPath: dashboard.monthlyTrend,
      urlPrefix: USER_ROLE[userRole]
    }
  )

  const monthlyTrend = monthlyTrendData?.data

  return (
    <div className='flex flex-col gap-10 lg:gap-12'>
      {/* <DashboardHeaderSection
        title='Affiliate Dashboard'
        description='Track sales, renewals and share plan details.'
      >
        <AffiliateDashboardTabs />
      </DashboardHeaderSection> */}
      <AffiliateHeaderSection />

      <AffiliateDashboardClient
        initialDashboardSummary={dashboardSummary}
        initialRecentPurchases={recentPurchases}
        initialMonthlyTrend={monthlyTrend}
      />
    </div>
  )
}
