'use client'

import { useState } from 'react'
import PlanBadge from '@/components/badge/PlanBadge'
import { usePagination } from '@/hooks/usePagination'
import PageLoader from '@/components/loaders/PageLoader'
import GenericTable from '@/components/table/GenericTable'
import { PrimaryButton } from '@/components/button/Button'
import PageHeader from '@/components/layout/page/PageHeader'
import FilterWrapper from '@/components/filter/FilterWrapper'
import PageContent from '@/components/layout/page/PageContent'
import AddPartner from '@/components/pages/partner/AddPartner'
import PageWrapper from '@/components/layout/page/PageWrapper'
import { getTableSerialNumberColumn } from '@/utils/objectUtils'
import NoDataWrapper from '@/components/layout/page/NoDataWrapper'
import GenericPagination from '@/components/table/GenericPagination'
import { FILTER_FIELD_TYPES } from '@/constants/filter/filterFieldTypes'

export default function Page() {
  const [filter, setFilter] = useState({
    search: '',
    status: null
  })

  const [totalCount, setTotalCount] = useState()
  const [addModal, setAddModal] = useState(false)
  const [listData, setListData] = useState([
    {
      id: 78548,
      customer: 'John Doe',
      date: '20 July 2025',
      visits: 30,
      email: 'john@gmail.com',
      plan: 'Core'
    },
    {
      id: 78549,
      customer: 'John Doe',
      date: '20 July 2025',
      visits: 30,
      email: 'john@gmail.com',
      plan: 'Pulse'
    },
    {
      id: 78550,
      customer: 'John Doe',
      date: '20 July 2025',
      visits: 30,
      email: 'john@gmail.com',
      plan: 'Core'
    },
    {
      id: 78551,
      customer: 'John Doe',
      date: '20 July 2025',
      visits: 30,
      email: 'john@gmail.com',
      plan: 'Zenith'
    }
  ])

  const [limit, _, skip, setSkip] = usePagination(10)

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
      name: 'date',
      label: 'Date',
      placeholder: 'Select any'
    },
    {
      type: FILTER_FIELD_TYPES.SELECT,
      name: 'plan',
      label: 'Plan',
      placeholder: 'Select any'
    }
  ]

  return (
    <PageWrapper>
      <PageHeader title={'Customer Redemption'}>
        <PrimaryButton
          onClick={() => setAddModal(true)}
          className={'leading-4'}
          text={'Download Report'}
        />
      </PageHeader>
      <PageContent>
        <FilterWrapper
          fields={FILTER_FIELDS}
          filterState={filter}
          setFilter={setFilter}
          updateSkip={setSkip}
        />
        <PageLoader>
          <NoDataWrapper
            message={
              Object.values(filter)?.some((each) => each)
                ? 'No Partner available for this filter'
                : 'No Partner added yet start by adding one'
            }
            isEmpty={listData?.length === 0}
          >
            <GenericTable
              dataLoading={false}
              data={listData}
              haveSlNo
              columns={[
                getTableSerialNumberColumn(skip),
                {
                  title: 'Date',
                  key: 'date',
                  dataClassName: 'text-[12px] font-medium text-third_text'
                },
                {
                  title: 'Customer',
                  key: 'customer',
                  customComponent: (row) => (
                    <div className='flex flex-col'>
                      <span className='text-primary_text text-[12px] font-medium'>
                        {row.customer}
                      </span>
                      {row.email && (
                        <span className='text-secondary_text text-[10px] font-normal'>
                          {row.email}
                        </span>
                      )}
                    </div>
                  )
                },
                {
                  title: 'No.of Visits',
                  key: 'visits',
                  dataClassName: 'text-[12px] font-medium text-third_text'
                },
                {
                  title: 'Plan',
                  key: 'plans',
                  customComponent: (row) => <PlanBadge plan={row.plan} />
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
            successCall={() => {}}
          />
        )}
      </PageContent>
    </PageWrapper>
  )
}
