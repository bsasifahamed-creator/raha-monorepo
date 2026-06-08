'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'

import visit from '@/api/visit'
import { formatDate } from '@/utils/dateUtils'
import PlanBadge from '@/components/badge/PlanBadge'
import { useProfileGETFetch } from '@/hooks/useFetch'
import { usePagination } from '@/hooks/usePagination'
import PageLoader from '@/components/loaders/PageLoader'
import GenericTable from '@/components/table/GenericTable'
import { getTableSerialNumberColumn } from '@/utils/objectUtils'
import NoDataWrapper from '@/components/layout/page/NoDataWrapper'
import GenericPagination from '@/components/table/GenericPagination'
import ImageWithFallback from '@/components/image/ImageWithFallback'

export default function VisitHistoryTable({}) {
  const { id } = useParams()
  const [totalCount, setTotalCount] = useState()
  const [limit, _, skip, setSkip] = usePagination(10)

  const [TableLoading, TableData] = useProfileGETFetch({
    endpointURL: visit.list,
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
        message={'No Partner added yet start by adding one'}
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
              customComponent: (row) => formatDate(row.visitDate)
            },
            {
              title: 'Time',
              key: 'time',
              customComponent: (row) => formatDate(row.visitDate, 'hh:mm A')
            },
            {
              title: 'Partner',
              key: 'partner',
              customComponent: (row) => (
                <div className='flex items-center gap-3'>
                  {row?.partner && (
                    <ImageWithFallback
                      width={50}
                      height={50}
                      src={row?.partner?.image}
                      alt={'image'}
                      className='h-10 w-10 shrink-0 rounded object-cover'
                    />
                  )}
                  <div className='flex flex-col'>
                    <span className='text-third_text text-xs font-medium'>
                      {row?.partner?.name}
                    </span>
                    <span className='text-secondary_text text-[10px]'>
                      {row?.partner?.address}
                    </span>
                  </div>
                </div>
              )
            },
            {
              title: 'Current Plan',
              key: 'plan',
              noBorder: true,
              customComponent: (row) => <PlanBadge plan={row.plan.name} />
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
