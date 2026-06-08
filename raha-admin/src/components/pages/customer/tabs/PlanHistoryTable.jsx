'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'

import { formatDate } from '@/utils/dateUtils'
import plan_purchase from '@/api/plan_purchase'
import PlanBadge from '@/components/badge/PlanBadge'
import { usePagination } from '@/hooks/usePagination'
import { useProfileGETFetch } from '@/hooks/useFetch'
import PageLoader from '@/components/loaders/PageLoader'
import StatusBadge from '@/components/badge/StatusBadge'
import GenericTable from '@/components/table/GenericTable'
import { getTableSerialNumberColumn } from '@/utils/objectUtils'
import NoDataWrapper from '@/components/layout/page/NoDataWrapper'
import GenericPagination from '@/components/table/GenericPagination'

export default function PlanHistoryTable({}) {
  const { id } = useParams()
  const [totalCount, setTotalCount] = useState()
  const [limit, _, skip, setSkip] = usePagination(10)

  const [TableLoading, TableData] = useProfileGETFetch({
    endpointURL: plan_purchase.list,
    requestBody: { customerId: id, limit, skip },
    successCallBack: (res) => {
      setTotalCount(res?.totalCount)
    },
    refetchFlags: [skip, limit],
    formatResponseCallback: ({ data }) => data
  })

  return (
    <PageLoader isLoading={TableLoading}>
      <NoDataWrapper
        message={'No Plans added yet start by adding one'}
        isEmpty={!TableLoading && TableData?.length === 0}
      >
        <GenericTable
          dataLoading={TableLoading}
          data={TableData}
          haveSlNo
          columns={[
            getTableSerialNumberColumn(skip),
            {
              title: 'Date',
              key: 'date',
              customComponent: (row) => formatDate(row.createdAt)
            },
            {
              title: 'Plan',
              key: 'plan',
              customComponent: (row) => <PlanBadge plan={row.plan.name} />
            },
            {
              title: 'Expiry',
              key: 'expiry',
              customComponent: (row) => formatDate(row.endDate)
            },
            {
              title: 'Status',
              key: 'status',
              noBorder: true,
              customComponent: (row) => {
                const status = row.isSuperseded
                  ? 'Superseded'
                  : new Date() < new Date(row.endDate)
                    ? 'Active'
                    : 'Inactive'

                return <StatusBadge status={status} />
              }
            }
          ]}
        />

        <div className='py-[18px]'>
          <GenericPagination
            itemsPerPage={limit}
            currentOffSet={skip}
            updateOffsetHandle={setSkip}
            totalItems={totalCount}
          />
        </div>
      </NoDataWrapper>
    </PageLoader>
  )
}
