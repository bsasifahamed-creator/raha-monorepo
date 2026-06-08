'use client'

import React, { useEffect, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import Cookies from 'js-cookie'

import plan_purchase from '@/api/plan_purchase'
import { USER_ROLE } from '@/constants/app-constants'
import { usePagination } from '@/hooks/usePagination'
import { userRoleKey } from '@/constants/api-constants'
import GenericPagination from '../core/GenericPagination'
import FadeUpSection from '@/components/core/FadeUpAnimation'
import BuyPlanModal from '@/components/modals/buy-plan/BuyPlanModal'
import { makeProfileGETCall } from '@/helpers/api/api-call-handlers-client'
import AffiliateSalesTable from '@/components/affiliate-dashboard/AffiliateSalesTable'

export default function AffiliateSalesClient({
  initialSales,
  initialTotalCount,
  initialUniqueUsers
}) {
  const searchParams = useSearchParams()
  const page = searchParams.get('page') || 1

  const userRole = Cookies.get(userRoleKey)

  const [sales, setSales] = useState(initialSales)
  const [totalCount, setTotalCount] = useState(initialTotalCount)
  const [uniqueUsers, setUniqueUsers] = useState(initialUniqueUsers)

  const [limit, , skip, updateSkip] = usePagination({ page })

  const refetchSalesData = async () => {
    try {
      const { responseData } = await makeProfileGETCall({
        urlPath: plan_purchase.list,
        urlPrefix: USER_ROLE[userRole],
        reqBody: { limit, skip }
      })
      setSales(responseData?.data || [])
      setTotalCount(responseData?.totalCount || 0)
      setUniqueUsers(responseData?.uniqueUsers || 0)
    } catch (err) {
      console.error('Error fetching sales:', err)
    }
  }

  useEffect(() => {
    refetchSalesData()
  }, [skip, limit])

  return (
    <div className='flex flex-col gap-10 lg:gap-12'>
      <section className='container'>
        <BuyPlanModal
          buttonText='Add New Sale'
          buttonClassName='h-12'
          onSuccess={refetchSalesData}
        />
      </section>

      <FadeUpSection className='container'>
        <div className='flex flex-col gap-8'>
          <div className='flex flex-col overflow-hidden rounded-[12px] border border-white/20 shadow-xs'>
            <div className='flex gap-2 bg-white/8 px-6 py-5'>
              <div className='font-cygre-semibold text-lg'>Sales</div>
              <div className='font-cygre-medium flex items-center justify-center rounded-full border border-[#E9D7FE]/23 bg-[#F9F5FF]/16 px-2 py-px text-xs text-[#FF966A]'>
                {uniqueUsers} {uniqueUsers === 1 ? 'user' : 'users'}
              </div>
            </div>

            <div className='border-t border-[#E9EAEB]/12 bg-white/10'>
              <AffiliateSalesTable sales={sales} />
            </div>
          </div>

          {totalCount > 0 && (
            <GenericPagination
              itemsPerPage={limit}
              currentOffSet={skip}
              updateOffsetHandle={updateSkip}
              totalItems={totalCount}
            />
          )}
        </div>
      </FadeUpSection>
    </div>
  )
}
