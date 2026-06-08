import React, { useState } from 'react'
import { formatDate } from '@/utils/dateUtils'
import plan_purchase from '@/api/plan_purchase'
import { useProfileGETFetch } from '@/hooks/useFetch'
import SummaryTableWrapper from './SummaryTableWrapper'
import PageLoader from '@/components/loaders/PageLoader'
import GenericTable from '@/components/table/GenericTable'
import { getTableSerialNumberColumn } from '@/utils/objectUtils'
import PlanBadge from '@/components/badge/PlanBadge'

export default function RecentPurchaseTable() {
  const [listData, setListData] = useState()

  useProfileGETFetch({
    endpointURL: plan_purchase.list,
    requestBody: {
      limit: 5,
      skip: 0
    },
    abortSameRequestFound: false,
    successCallBack: ({ data }) => {
      setListData(data)
    }
  })

  return (
    <SummaryTableWrapper title={'Recent Purchases'}>
      <PageLoader>
        <GenericTable
          dataLoading={false}
          data={listData}
          haveSlNo
          columns={[
            getTableSerialNumberColumn(0),
            {
              title: 'Date',
              key: 'createdAt',
              customComponent: (row) => formatDate(row.createdAt)
            },
            {
              title: 'Customer',
              key: 'customer',
              customComponent: (row) => (
                <div className='flex flex-col'>
                  <span className='text-primary_text text-xs font-medium'>
                    {row?.customer?.fullName}
                  </span>
                  {row?.customer?.email && (
                    <span className='text-secondary_text text-[10px]'>
                      {row.customer.email}
                    </span>
                  )}
                </div>
              )
            },
            {
              title: 'Plan',
              key: 'plan',
              customComponent: (row) => <PlanBadge plan={row.plan?.name} />
            }
          ]}
        />
      </PageLoader>
    </SummaryTableWrapper>
  )
}
