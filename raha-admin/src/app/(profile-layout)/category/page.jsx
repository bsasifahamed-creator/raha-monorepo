'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

import category from '@/api/category'
import PlanBadge from '@/components/badge/PlanBadge'
import { usePagination } from '@/hooks/usePagination'
import { useProfileGETFetch } from '@/hooks/useFetch'
import PageLoader from '@/components/loaders/PageLoader'
import GenericTable from '@/components/table/GenericTable'
import { PrimaryButton } from '@/components/button/Button'
import PageHeader from '@/components/layout/page/PageHeader'
import FilterWrapper from '@/components/filter/FilterWrapper'
import PageContent from '@/components/layout/page/PageContent'
import PageWrapper from '@/components/layout/page/PageWrapper'
import { getTableSerialNumberColumn } from '@/utils/objectUtils'
import AddCategory from '@/components/pages/category/AddCategory'
import NoDataWrapper from '@/components/layout/page/NoDataWrapper'
import ImageWithFallback from '@/components/image/ImageWithFallback'
import GenericPagination from '@/components/table/GenericPagination'
import TableActions from '@/components/table/table-action/TableActions'
import { FILTER_FIELD_TYPES } from '@/constants/filter/filterFieldTypes'

export default function page() {
  const router = useRouter()

  const [listData, setListData] = useState([])
  const [totalCount, setTotalCount] = useState()
  const [addModal, setAddModal] = useState(false)
  const [filter, setFilter] = useState({
    search: '',
    status: null
  })

  const [limit, _, skip, setSkip] = usePagination(10)

  const [isLoading, list, isError, triggerRefetch] = useProfileGETFetch({
    endpointURL: category.list,
    requestBody: {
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

  const getDiscountPercentage = (plans = [], tier) => {
    const found = plans.find((p) => p.tier === tier)
    if (!found) return '--'

    return `${found.discountPercentage}%`
  }

  const FILTER_FIELDS = [
    {
      type: FILTER_FIELD_TYPES.SEARCH,
      name: 'search',
      label: 'Search',
      placeholder: 'Search here',
      colSpan: 3
    }
  ]

  return (
    <PageWrapper>
      <PageHeader title={'Category'}>
        <PrimaryButton
          onClick={() => setAddModal({ open: true, initialValues: null })}
          className={'leading-4'}
          text={'Add Category'}
        />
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
                ? 'No Category available for this filter'
                : 'No Category added yet start by adding one'
            }
            isEmpty={!isLoading && listData?.length === 0}
          >
            <GenericTable
              dataLoading={isLoading}
              haveRowClick
              rowClickAction={(row) => {
                router.push(`/category/detail/${row?._id}`)
              }}
              data={listData}
              haveSlNo
              columns={[
                getTableSerialNumberColumn(skip),
                {
                  title: 'Category ID',
                  key: 'refNo',
                  dataClassName:
                    'text-xs font-medium text-third_text hover:text-primary_text hover:font-[500]'
                },
                {
                  title: 'Category',
                  key: 'category',
                  customComponent: (row) => (
                    <div className='flex items-center gap-3'>
                      <ImageWithFallback
                        src={row?.image}
                        alt={'image'}
                        width={200}
                        height={200}
                        className='h-10 w-10 shrink-0 rounded object-cover'
                      />

                      <span className='text-third_text text-xs font-medium'>
                        {row?.name}
                      </span>
                    </div>
                  )
                },
                {
                  title: <PlanBadge plan='Core' />,
                  key: 'core',
                  dataClassName: 'text-xs font-medium text-third_text',
                  customComponent: (row) => {
                    return <>{getDiscountPercentage(row.plans, 1)}</>
                  }
                },
                {
                  title: <PlanBadge plan='Pulse' />,
                  key: 'pulse',
                  dataClassName: 'text-xs font-medium text-third_text',
                  customComponent: (row) => {
                    return <>{getDiscountPercentage(row.plans, 2)}</>
                  }
                },
                {
                  title: <PlanBadge plan='Zenith' />,
                  key: 'zenith',
                  dataClassName: 'text-xs font-medium text-third_text',
                  customComponent: (row) => {
                    return <>{getDiscountPercentage(row.plans, 3)}</>
                  }
                },
                {
                  title: '',
                  headerClassName: 'border-l border-card_border',
                  dataClassName: ' border-l border-card_border cursor-default',
                  customComponent: (row) => {
                    return (
                      <div onClick={(e) => e.stopPropagation()}>
                        <TableActions
                          haveDeleteAction
                          haveEditAction
                          deleteActionParams={{
                            sectionName: row.category,
                            apiURL: category.delete,
                            id: row?._id,
                            refetch: triggerRefetch
                          }}
                          editActionParams={{
                            onClick: () => {
                              setAddModal({ initialValues: row })
                            }
                          }}
                        />
                      </div>
                    )
                  }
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
          <AddCategory
            isOpen={addModal}
            initialValues={addModal?.initialValues}
            setIsOpen={setAddModal}
            successCall={triggerRefetch}
          />
        )}
      </PageContent>
    </PageWrapper>
  )
}
