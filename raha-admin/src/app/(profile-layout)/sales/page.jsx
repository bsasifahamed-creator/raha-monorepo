'use client'

import { useState } from 'react'
import affiliate from '@/api/affiliate'
import { usePlans } from '@/hooks/usePlans'
import { formatDate } from '@/utils/dateUtils'
import plan_purchase from '@/api/plan_purchase'
import { useProfileGETFetch } from '@/hooks/useFetch'
import { usePagination } from '@/hooks/usePagination'
import PageLoader from '@/components/loaders/PageLoader'
import GenericTable from '@/components/table/GenericTable'
import PageHeader from '@/components/layout/page/PageHeader'
import FilterWrapper from '@/components/filter/FilterWrapper'
import PageWrapper from '@/components/layout/page/PageWrapper'
import PageContent from '@/components/layout/page/PageContent'
import { getTableSerialNumberColumn } from '@/utils/objectUtils'
import NoDataWrapper from '@/components/layout/page/NoDataWrapper'
import GenericPagination from '@/components/table/GenericPagination'
import { FILTER_FIELD_TYPES } from '@/constants/filter/filterFieldTypes'
import PlanBadge from '@/components/badge/PlanBadge'

export default function page() {
  const [listData, setListData] = useState([])
  const [totalCount, setTotalCount] = useState()
  const [filter, setFilter] = useState({
    search: '',
    plan: { label: '', value: '' },
    affiliate: { label: '', value: '' },
    date: []
  })

  const { plans } = usePlans()
  const [limit, _, skip, setSkip] = usePagination(10)

  const [isLoading] = useProfileGETFetch({
    endpointURL: plan_purchase.list,
    requestBody: {
      searchText: filter.search,
      planId: filter.plan?.value,
      affiliateId: filter.affiliate?.value,
      fromDate: filter?.date[0]
        ? formatDate(filter?.date[0], 'YYYY-MM-DD', false)
        : undefined,
      toDate: filter?.date[1]
        ? formatDate(filter?.date[1], 'YYYY-MM-DD', false)
        : undefined,
      skip,
      limit
    },
    refetchFlags: [filter, skip, limit],
    successCallBack: (res) => {
      setListData(res?.data)
      setTotalCount(res?.totalCount)
    }
  })

  const [isGeneralAffiliateListLoading, generalAffiliateList] =
    useProfileGETFetch({
      endpointURL: affiliate.list_general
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
      type: FILTER_FIELD_TYPES.DATE_RANGE,
      name: 'date',
      label: 'Date',
      placeholder: 'Select any',
      dateRange: true
    },
    {
      type: FILTER_FIELD_TYPES.SELECT,
      name: 'affiliate',
      label: 'Affiliate',
      placeholder: 'Select any',
      isLoading: isGeneralAffiliateListLoading,
      options: generalAffiliateList?.data?.map((item) => ({
        label: item.name,
        value: item._id
      }))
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
      <PageHeader title={'Sales'} />
      <PageContent>
        <FilterWrapper
          fields={FILTER_FIELDS}
          filterState={filter}
          setFilter={setFilter}
          updateSkip={setSkip}
        />
        <PageLoader isLoading={isLoading}>
          <NoDataWrapper
            message={
              Object.values(filter)?.some((each) => each)
                ? 'No Sale available for this filter'
                : 'No Sale added yet start by adding one'
            }
            isEmpty={!isLoading && listData?.length === 0}
          >
            <GenericTable
              dataLoading={isLoading}
              data={listData}
              haveSlNo
              columns={[
                getTableSerialNumberColumn(skip),
                {
                  title: 'Sales ID',
                  key: 'refNo',
                  dataClassName: 'font-[500] text-[12px] text-third_text'
                },
                {
                  title: 'Date',
                  key: 'createdAt',
                  customComponent: (row) => formatDate(row.createdAt),
                  dataClassName: 'font-[500] text-[12px] text-third_text'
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
                  title: 'Affiliate',
                  key: 'affiliate',
                  dataClassName: 'font-[500] text-[12px] text-third_text',
                  customComponent: (row) =>
                    row?.affiliate ? row.affiliate.name : 'Nil'
                },
                {
                  title: 'Amount',
                  key: 'totalPaid',
                  dataClassName: 'font-[500] text-[12px] text-third_text'
                },
                {
                  title: 'Plan',
                  key: 'plan',
                  customComponent: (row) => <PlanBadge plan={row.plan?.name} />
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
        </PageLoader>
      </PageContent>
    </PageWrapper>
  )
}
