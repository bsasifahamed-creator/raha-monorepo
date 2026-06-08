'use client'

import Cookies from 'js-cookie'
import React, { useState } from 'react'

import dashboard from '@/api/dashboard'
import plan_purchase from '@/api/plan_purchase'
import { dateConvert } from '@/utils/date-utils'
import { userRoleKey } from '@/constants/api-constants'
import CountUpNumber from '@/components/core/CountUpNumber'
import FadeUpSection from '@/components/core/FadeUpAnimation'
import BuyPlanModal from '@/components/modals/buy-plan/BuyPlanModal'
import { DEFAULT_CURRENCY, USER_ROLE } from '@/constants/app-constants'
import { makeProfileGETCall } from '@/helpers/api/api-call-handlers-client'
import MonthlyTrendChart from '@/components/affiliate-dashboard/MonthlyTrendChart'

export default function AffiliateDashboardClient({
  initialDashboardSummary,
  initialRecentPurchases,
  initialMonthlyTrend
}) {
  const userRole = Cookies.get(userRoleKey)

  const [dashboardSummary, setDashboardSummary] = useState(
    initialDashboardSummary
  )
  const [recentPurchases, setRecentPurchases] = useState(initialRecentPurchases)
  const [monthlyTrend, setMonthlyTrend] = useState(initialMonthlyTrend)

  const refetchDashboardData = async () => {
    try {
      const [summaryRes, purchasesRes, trendRes] = await Promise.all([
        makeProfileGETCall({
          urlPath: dashboard.summary,
          urlPrefix: USER_ROLE[userRole]
        }),
        makeProfileGETCall({
          urlPath: plan_purchase.list,
          urlPrefix: USER_ROLE[userRole],
          reqBody: { limit: 5 }
        }),
        makeProfileGETCall({
          urlPath: dashboard.monthlyTrend,
          urlPrefix: USER_ROLE[userRole]
        })
      ])

      setDashboardSummary(summaryRes?.responseData?.data)
      setRecentPurchases(purchasesRes?.responseData?.data)
      setMonthlyTrend(trendRes?.responseData?.data)
    } catch (err) {
      console.error('Failed to refetch dashboard:', err)
    }
  }

  const stats = [
    {
      title: 'Revenue',
      value: dashboardSummary?.revenue || 0,
      subtitle: 'All time paid'
    },
    {
      title: 'Sales',
      value: dashboardSummary?.sales || 0,
      subtitle: 'All time'
    },
    {
      title: 'Customers',
      value: dashboardSummary?.customers || 0,
      subtitle: 'Unique buyers'
    },
    {
      title: 'Expiring < 7d',
      value: dashboardSummary?.expiringSoon || 0,
      subtitle: 'Renew soon'
    }
  ]

  return (
    <div className='flex flex-col gap-10 lg:gap-12'>
      <section className='container'>
        <BuyPlanModal
          buttonText='Add New Sale'
          buttonClassName='h-12'
          onSuccess={refetchDashboardData}
        />
      </section>

      <FadeUpSection>
        <div className='mt-2 flex flex-col gap-6'>
          <div className='container grid grid-cols-2 gap-2 sm:grid-cols-2 sm:gap-4 md:gap-6 lg:grid-cols-4'>
            {stats.map((stat, index) => (
              <FadeUpSection key={index}>
                <div
                  key={index}
                  className="group flex flex-col rounded-2xl border border-white/10 bg-[linear-gradient(180deg,rgba(250,250,250,0.06)_0%,rgba(255,255,255,0.11)_100%)] p-6 hover:bg-[linear-gradient(180deg,rgba(250,250,250,0.19)_0%,rgba(255,255,255,0.11)_100%),url('/assets/images/how-it-works-card-bg-texture.webp')] lg:gap-10"
                >
                  <div className='flex flex-col gap-6'>
                    <div className='font-cygre-medium text-xl'>
                      {stat.title}
                    </div>
                    <div className='font-cygre-medium text-2xl text-[#D180FF] duration-300 sm:text-3xl md:text-4xl lg:group-hover:translate-y-3 2xl:text-5xl'>
                      {stat.title === 'Revenue' && `${DEFAULT_CURRENCY} `}
                      <CountUpNumber value={stat.value} />
                    </div>
                  </div>
                  <div className='font-cygre-book text-sm text-[#9A9A9A]'>
                    {stat.subtitle}
                  </div>
                </div>
              </FadeUpSection>
            ))}
          </div>

          <div className='container grid grid-cols-12 gap-6'>
            <div className='col-span-12 flex flex-col rounded-2xl bg-[#222222] p-4 sm:p-6 md:p-8 lg:col-span-7'>
              <div className='flex flex-col gap-2'>
                <div className='font-cygre-semibold text-2xl'>
                  Monthly Trend
                </div>
                <div className='font-cygre-book text-[16px] text-[#B3B3B3]'>
                  Weekly totals · last 8 weeks
                </div>
              </div>
              <div className='flex'>
                <div className='flex w-10 items-center'>
                  <div className='font-cygre-medium origin-top-left -rotate-90 transform text-sm whitespace-nowrap'>
                    Revenue ({DEFAULT_CURRENCY})
                  </div>
                </div>

                <div className='flex w-full flex-col'>
                  <MonthlyTrendChart
                    key={JSON.stringify(monthlyTrend)}
                    monthlyTrend={monthlyTrend}
                  />

                  <div className='font-cygre-medium mt-2 text-center text-sm'>
                    Date Range (Weekly)
                  </div>
                </div>
              </div>
            </div>

            <div className='col-span-12 flex flex-col gap-8 rounded-2xl bg-[#222222] p-8 lg:col-span-5'>
              <div className='text-2xl font-semibold'>Recent Purchases</div>
              <div className='grid grid-cols-12 gap-2'>
                {recentPurchases?.map((transaction) => (
                  <div
                    key={transaction._id}
                    className='group col-span-12 flex justify-between rounded-[12px] border border-white/10 bg-[linear-gradient(180deg,rgba(250,250,250,0.06)_0%,rgba(255,255,255,0.11)_100%)] p-4 md:col-span-6 lg:col-span-12'
                  >
                    <div className='flex flex-col gap-2 duration-300 lg:group-hover:translate-x-2'>
                      <div className='font-cygre-medium text-xl'>
                        {transaction?.customer?.fullName}
                      </div>
                      <div className='font-cygre-medium text-[16px] text-[#CACACA]'>
                        {transaction?.planName} -{' '}
                        {dateConvert(transaction?.createdAt, 'MMM, DD, YYYY')}
                      </div>
                    </div>
                    <div className='font-cygre-medium text-xl text-[#FFDD00]'>
                      {DEFAULT_CURRENCY} {transaction?.totalPaid || 0}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </FadeUpSection>
    </div>
  )
}
