'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

import customer from '@/api/customers'
import { usePlans } from '@/hooks/usePlans'
import PlanBadge from '@/components/badge/PlanBadge'
import { usePagination } from '@/hooks/usePagination'
import { useProfileGETFetch } from '@/hooks/useFetch'
import GenericTable from '@/components/table/GenericTable'
import PageHeader from '@/components/layout/page/PageHeader'
import FilterWrapper from '@/components/filter/FilterWrapper'
import PageWrapper from '@/components/layout/page/PageWrapper'
import PageContent from '@/components/layout/page/PageContent'
import { DEFAULT_COUNTRY_CODE } from '@/constants/app/constants'
import { getTableSerialNumberColumn } from '@/utils/objectUtils'
import NoDataWrapper from '@/components/layout/page/NoDataWrapper'
import GenericPagination from '@/components/table/GenericPagination'
import { FILTER_FIELD_TYPES } from '@/constants/filter/filterFieldTypes'

export default function Page() {
  const router = useRouter()

  const [listData, setListData] = useState([])
  const [totalCount, setTotalCount] = useState()
  const [filter, setFilter] = useState({
    search: '',
    plan: { label: '', value: '' }
  })

  const { plans } = usePlans()
  const [limit, _, skip, setSkip] = usePagination(10)

  const [isLoading] = useProfileGETFetch({
    endpointURL: customer.list,
    requestBody: {
      plan: filter.plan?.value,
      searchText: filter.search,
      limit,
      skip
    },
    refetchFlags: [filter, skip, limit],
    successCallBack: (res) => {
      setListData(res?.data)
      setTotalCount(res?.totalCount)
    }
  })

  const FILTER_FIELDS = [
    {
      type: FILTER_FIELD_TYPES.SEARCH,
      name: 'search',
      label: 'Search',
      placeholder: 'Search here',
      colSpan: 3
    },
    {
      type: FILTER_FIELD_TYPES.SELECT,
      name: 'plan',
      label: 'Plan',
      placeholder: 'Select any',
      options: plans
    }
  ]

  return (
    <PageWrapper>
      <PageHeader title='Customers' />

      <PageContent>
        <FilterWrapper
          fields={FILTER_FIELDS}
          filterState={filter}
          setFilter={setFilter}
          updateSkip={setSkip}
        />
        <NoDataWrapper
          message={
            Object.values(filter)?.some((each) => each)
              ? 'No Customer available for this filter'
              : 'No Customer added yet start by adding one'
          }
          isEmpty={!isLoading && listData?.length === 0}
        >
          <GenericTable
            dataLoading={isLoading}
            haveRowClick
            rowClickAction={(row) => {
              router.push(`/customer/details/${row?._id}`)
            }}
            data={listData}
            haveSlNo
            columns={[
              getTableSerialNumberColumn(skip),
              {
                title: 'Customer ID',
                key: 'refNo',
                dataClassName:
                  ' text-third_text text-xs hover:text-primary_text'
              },
              {
                title: 'Customer',
                key: 'key',
                customComponent: (row) => (
                  <div className='flex flex-col'>
                    <span className='text-primary_text text-xs font-medium'>
                      {row.fullName}
                    </span>
                    {row.email && (
                      <span className='text-secondary_text text-[10px]'>
                        {row.email}
                      </span>
                    )}
                  </div>
                )
              },
              {
                title: 'WhatsApp',
                key: 'number',
                dataClassName: ' text-third_text text-[12px]',
                customComponent: (row) => {
                  return (
                    <span>
                      {row.phoneNumber
                        ? `${DEFAULT_COUNTRY_CODE} ${row.phoneNumber}`
                        : ''}
                    </span>
                  )
                }
              },
              {
                title: 'Plan',
                key: 'plan',
                customComponent: (row) => (
                  <PlanBadge plan={row.activePlan?.name} />
                ),
                noBorder: true
              }
            ]}
          />
          <GenericPagination
            itemsPerPage={limit}
            currentOffSet={skip}
            updateOffsetHandle={setSkip}
            totalItems={totalCount}
          />
        </NoDataWrapper>
      </PageContent>
    </PageWrapper>
  )
}
