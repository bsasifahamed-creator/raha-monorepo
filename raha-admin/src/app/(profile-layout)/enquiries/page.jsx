'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { usePagination } from '@/hooks/usePagination'
import { useProfileGETFetch } from '@/hooks/useFetch'
import PageLoader from '@/components/loaders/PageLoader'
import GenericTable from '@/components/table/GenericTable'
import PageHeader from '@/components/layout/page/PageHeader'
import FilterWrapper from '@/components/filter/FilterWrapper'
import PageContent from '@/components/layout/page/PageContent'
import PageWrapper from '@/components/layout/page/PageWrapper'
import { getTableSerialNumberColumn } from '@/utils/objectUtils'
import NoDataWrapper from '@/components/layout/page/NoDataWrapper'
import GenericPagination from '@/components/table/GenericPagination'
import { FILTER_FIELD_TYPES } from '@/constants/filter/filterFieldTypes'
import enquiry from '@/api/enquiry'
import { Eye } from '@/components/Icons'
import { formatDate } from '@/utils/dateUtils'
import { DEFAULT_COUNTRY_CODE } from '@/constants/app/constants'
import ViewEnquiries from '@/components/pages/enquiries/ViewEnquiries'

export default function page() {
  const router = useRouter()
  const [totalCount, setTotalCount] = useState()
  const [addModal, setAddModal] = useState(false)
  const [filter, setFilter] = useState({
    search: '',
    date: []
  })

  const [limit, _, skip, setSkip] = usePagination(10)

  const [isLoading, list, isError, triggerRefetch] = useProfileGETFetch({
    endpointURL: enquiry.list,
    requestBody: {
      searchText: filter.search,
      fromDate: filter?.date[0]
        ? formatDate(filter?.date[0], 'YYYY-MM-DD', false)
        : undefined,
      toDate: filter?.date[1]
        ? formatDate(filter?.date[1], 'YYYY-MM-DD', false)
        : undefined,
      limit,
      skip
    },
    refetchFlags: [filter, skip, limit],
    formatResponseCallback: ({ data }) => data,
    successCallBack: (res) => {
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
    }
  ]
  return (
    <PageWrapper>
      <PageHeader title={'Enquiries'}></PageHeader>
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
                ? 'No Enquiries available for this filter'
                : 'No Enquiries added yet start by adding one'
            }
            isEmpty={!isLoading && list?.length === 0}
          >
            <GenericTable
              dataLoading={isLoading}
              data={list}
              haveSlNo
              rowClickAction={(row) => {
                setAddModal({ open: true, values: row })
              }}
              haveRowClick
              columns={[
                getTableSerialNumberColumn(skip),
                {
                  title: 'Date',
                  key: 'createdAt',
                  customComponent: (row) => formatDate(row.createdAt),
                  dataClassName:
                    'text-xs font-medium text-third_text hover:text-primary_text hover:font-[500]'
                },
                {
                  title: 'Name',
                  key: 'fullName',
                  dataClassName:
                    'text-xs font-medium text-third_text hover:text-primary_text hover:font-[500]'
                },
                {
                  title: 'Contact',
                  key: 'contact',
                  customComponent: (row) => (
                    <div className='flex flex-col'>
                      <span className='text-third_text text-xs font-medium'>
                        {DEFAULT_COUNTRY_CODE} {row?.phoneNumber}
                      </span>
                      <span className='text-secondary_text text-[10px]'>
                        {row?.email}
                      </span>
                    </div>
                  )
                },
                {
                  title: 'Message',
                  key: 'message',
                  dataClassName:
                    'text-xs font-medium text-third_text hover:text-primary_text hover:font-[500]'
                },
                {
                  title: '',
                  key: 'message',
                  headerClassName: 'border-l  border-card_border',
                  dataClassName: 'border-l  border-card_border',
                  customComponent: (row) => (
                    <button
                      onClick={() => setAddModal({ open: true, values: row })}
                      className='cursor-pointer'
                    >
                      <Eye />
                    </button>
                  )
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
          <ViewEnquiries
            data={addModal?.values}
            isOpen={addModal}
            setIsOpen={setAddModal}
          />
        )}
      </PageContent>
    </PageWrapper>
  )
}
