'use client'

import { useState } from 'react'
import { usePlans } from '@/hooks/usePlans'
import { formatDate } from '@/utils/dateUtils'
import Currency from '@/components/table/Currency'
import PlanBadge from '@/components/badge/PlanBadge'
import { useProfileGETFetch } from '@/hooks/useFetch'
import { usePagination } from '@/hooks/usePagination'
import PageLoader from '@/components/loaders/PageLoader'
import StatusBadge from '@/components/badge/StatusBadge'
import { PrimaryButton } from '@/components/button/Button'
import GenericTable from '@/components/table/GenericTable'
import payment_transaction from '@/api/payment_transaction'
import PageHeader from '@/components/layout/page/PageHeader'
import FilterWrapper from '@/components/filter/FilterWrapper'
import AddPartner from '@/components/pages/partner/AddPartner'
import PageContent from '@/components/layout/page/PageContent'
import PageWrapper from '@/components/layout/page/PageWrapper'
import { getTableSerialNumberColumn } from '@/utils/objectUtils'
import NoDataWrapper from '@/components/layout/page/NoDataWrapper'
import GenericPagination from '@/components/table/GenericPagination'
import { FILTER_FIELD_TYPES } from '@/constants/filter/filterFieldTypes'

export default function Page() {
  const [filter, setFilter] = useState({
    search: '',
    date: [],
    plan: { label: '', value: '' }
  })

  const [totalCount, setTotalCount] = useState()
  const [addModal, setAddModal] = useState(false)
  const [listData, setListData] = useState()

  const { plans } = usePlans()
  const [limit, _, skip, setSkip] = usePagination(10)

  const [isLoading] = useProfileGETFetch({
    endpointURL: payment_transaction.list,
    requestBody: {
      searchText: filter.search,
      planId: filter.plan?.value,
      fromDate: filter?.date?.[0]
        ? formatDate(filter?.date?.[0], 'YYYY-MM-DD', false)
        : undefined,
      toDate: filter?.date?.[1]
        ? formatDate(filter?.date?.[1], 'YYYY-MM-DD', false)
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
      name: 'plan',
      label: 'Plan',
      placeholder: 'Select any',
      options: plans
    }
  ]

  return (
    <PageWrapper>
      <PageHeader title={'Transaction'}>
        {/* <PrimaryButton
          onClick={() => setAddModal(true)}
          className={'leading-4'}
          text={'Download Report'}
        /> */}
      </PageHeader>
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
                ? 'No Partner available for this filter'
                : 'No Partner added yet start by adding one'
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
                  title: 'Transaction ID',
                  key: 'refNo',
                  dataClassName: 'text-[12px] font-medium text-third_text'
                },
                {
                  title: 'Date',
                  key: 'createdAt',
                  customComponent: (row) => formatDate(row.createdAt),
                  dataClassName: 'text-[12px] font-medium text-third_text'
                },
                {
                  title: 'Customer',
                  key: 'customer',
                  customComponent: (row) => (
                    <div className='flex flex-col'>
                      <span className='text-primary_text text-xs font-medium'>
                        {row.customerName}
                      </span>
                      {row.customerEmail && (
                        <span className='text-secondary_text text-[10px] font-normal'>
                          {row.customerEmail}
                        </span>
                      )}
                    </div>
                  )
                },
                {
                  title: 'Plan',
                  key: 'planName',
                  customComponent: (row) => <PlanBadge plan={row.planName} />
                },
                {
                  title: 'Affiliate',
                  key: 'affiliateName',
                  dataClassName: 'text-[12px] font-medium text-third_text',
                  customComponent: (row) =>
                    row?.affiliateName ? row.affiliateName : 'Nil'
                },
                {
                  title: 'Amount',
                  key: 'totalAmount',
                  customComponent: (row) => <Currency amount={row.totalAmount} />,
                  dataClassName: 'text-[12px] font-medium text-third_text'
                },
                {
                  title: 'Status',
                  key: 'paymentStatus',
                  customComponent: (row) => <StatusBadge status={row.paymentStatus} />,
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
        </PageLoader>
        {addModal && (
          <AddPartner
            isOpen={addModal}
            initialValues={addModal?.initialValues}
            setIsOpen={setAddModal}
            successCall={() => { }}
          />
        )}
      </PageContent>
    </PageWrapper>
  )
}
