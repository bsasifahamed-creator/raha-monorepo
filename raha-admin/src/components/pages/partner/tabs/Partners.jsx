'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

import partner from '@/api/partner'
import AddPartner from '../AddPartner'
import PlanBadge from '@/components/badge/PlanBadge'
import { usePagination } from '@/hooks/usePagination'
import { useProfileGETFetch } from '@/hooks/useFetch'
import PageLoader from '@/components/loaders/PageLoader'
import ChipGroup from '@/components/chip-group/ChipGroup'
import GenericTable from '@/components/table/GenericTable'
import useCategoryOptions from '@/hooks/useCategoryOptions'
import FilterWrapper from '@/components/filter/FilterWrapper'
import { sanitizeResponseMessage } from '@/utils/stringUtils'
import { makeProfilePOSTCall } from '@/methods/APICallHandlers'
import { DEFAULT_COUNTRY_CODE } from '@/constants/app/constants'
import { getTableSerialNumberColumn } from '@/utils/objectUtils'
import { failedToast, successToast } from '@/methods/toastHelper'
import NoDataWrapper from '@/components/layout/page/NoDataWrapper'
import ImageWithFallback from '@/components/image/ImageWithFallback'
import GenericPagination from '@/components/table/GenericPagination'
import TableActions from '@/components/table/table-action/TableActions'
import { FILTER_FIELD_TYPES } from '@/constants/filter/filterFieldTypes'

export default function Partners({ refetchPartner }) {
  const router = useRouter()
  const [filter, setFilter] = useState({
    search: '',
    category: { label: '', value: '' }
  })
  const [addModal, setAddModal] = useState(false)
  const [limit, _, skip, setSkip] = usePagination(10)
  const { categoryOptionsLoading, categoryOptions } = useCategoryOptions()

  const [isLoading, partnerList, isError, triggerRefetch, ___, __, totalCount] =
    useProfileGETFetch({
      endpointURL: partner.list,
      requestBody: {
        categoryId: filter.category?.value,
        searchText: filter.search,
        limit,
        skip
      },
      refetchFlags: [filter, skip, limit, refetchPartner],
      initialResponseValue: {
        data: []
      }
    })

  const handleToggle = (id) => {
    makeProfilePOSTCall({
      urlPath: partner.toggle_active,
      reqBody: { id: id },
      successCallBack: () => {
        successToast('Status updated Successfully')
      },
      errorCallBack: (err) => {
        failedToast(sanitizeResponseMessage(err?.message))
      },
      finalCallBack: () => {
        triggerRefetch()
      }
    })
  }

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
      name: 'category',
      label: 'Category',
      placeholder: 'Select any',
      options: categoryOptions,
      isLoading: categoryOptionsLoading
    }
  ]

  return (
    <div className='flex flex-col gap-4.5'>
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
          isEmpty={!isLoading && partnerList?.data?.length === 0}
        >
          <GenericTable
            dataLoading={isLoading}
            haveRowClick
            rowClickAction={(row) => {
              router.push(`/partner/detail/${row?._id}`)
            }}
            data={partnerList?.data}
            haveSlNo
            columns={[
              getTableSerialNumberColumn(skip),
              {
                title: 'Partner ID',
                key: 'refNo',
                dataClassName:
                  'text-xs font-medium text-third_text hover:text-primary_text hover:font-[500]'
              },
              {
                title: 'Partner',
                key: 'partner',
                customComponent: (row) => (
                  <div className='flex items-center gap-3'>
                    <ImageWithFallback
                      width={50}
                      height={50}
                      src={row?.image}
                      alt={'image'}
                      className='h-10 w-10 shrink-0 rounded object-cover'
                    />
                    <div className='flex flex-col'>
                      <span className='text-third_text text-xs font-medium'>
                        {row?.name}
                      </span>
                      <span className='text-secondary_text text-[10px]'>
                        {row?.address}
                      </span>
                    </div>
                  </div>
                )
              },
              {
                title: 'Category',
                key: 'category',
                dataClassName: 'text-xs font-medium text-third_text ',
                customComponent: (row) => (
                  <ChipGroup
                    items={
                      row?.categories?.map((c, index) => ({
                        id: index,
                        name: c.name
                      })) || []
                    }
                    maxLimit={2}
                  />
                )
              },
              {
                title: 'Contact',
                key: 'contact',
                customComponent: (row) => (
                  <div className='flex flex-col'>
                    <span className='text-third_text text-xs font-medium whitespace-nowrap'>
                      {DEFAULT_COUNTRY_CODE} {row?.phoneNumber}
                    </span>
                    <span className='text-secondary_text text-[10px]'>
                      {row?.email}
                    </span>
                  </div>
                )
              },
              {
                title: 'Accepted Plans',
                key: 'plans',
                customComponent: (row) => (
                  <div className='flex gap-1.5'>
                    {row.plans.map((plan, index) => (
                      <PlanBadge key={index} plan={plan.name} />
                    ))}
                  </div>
                )
              },
              {
                title: '',
                headerClassName: 'border-l border-card_border w-[108px]',
                dataClassName: ' border-l border-card_border cursor-default',
                customComponent: (row) => {
                  return (
                    <div
                      onClick={(e) => {
                        e.stopPropagation()
                      }}
                    >
                      <TableActions
                        haveDeleteAction
                        haveEditAction
                        haveToggleAction
                        toggleActionParams={{
                          initialIsChecked: row?.active,
                          onClick: () => {
                            handleToggle(row?._id, row?.active)
                          }
                        }}
                        deleteActionParams={{
                          sectionName: row.name,
                          apiURL: partner.delete,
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
        <AddPartner
          isOpen={addModal}
          initialValues={addModal?.initialValues}
          setIsOpen={setAddModal}
          successCall={triggerRefetch}
          // categoryOptions={categoryOptions}
          // categoryOptionsLoading={categoryOptionsLoading}
        />
      )}
    </div>
  )
}
