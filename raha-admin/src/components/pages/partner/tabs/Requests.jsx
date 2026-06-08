'use client'
import FilterWrapper from '@/components/filter/FilterWrapper'
import NoDataWrapper from '@/components/layout/page/NoDataWrapper'
import PageLoader from '@/components/loaders/PageLoader'
import GenericTable from '@/components/table/GenericTable'
import TableActions from '@/components/table/table-action/TableActions'
import { getTableSerialNumberColumn } from '@/utils/objectUtils'
import React, { useState } from 'react'
import GenericPagination from '@/components/table/GenericPagination'
import { FILTER_FIELD_TYPES } from '@/constants/filter/filterFieldTypes'
import { usePagination } from '@/hooks/usePagination'
import { SecondaryButton } from '@/components/button/Button'
import { useProfileGETFetch } from '@/hooks/useFetch'
import partner from '@/api/partner'
import { DEFAULT_COUNTRY_CODE } from '@/constants/app/constants'
import { makeProfilePOSTCall } from '@/methods/APICallHandlers'
import { failedToast, successToast } from '@/methods/toastHelper'
import { sanitizeResponseMessage } from '@/utils/stringUtils'
import ApproveConfirmationModal from '@/components/modal/confirmation-modals/ApproveConfirmationModal'

export default function Requests() {
  const [filter, setFilter] = useState({
    search: ''
  })
  const [showApproveConfirmationModal, setShowApproveConfirmationModal] =useState(false)
  const [selectedId, setSelectedId] = useState(null) 
  const [confirmationLoading, setConfirmationLoading] = useState(false)
  const [limit, _, skip, setSkip] = usePagination(10)
  const [isLoading, partnerList, isError, triggerRefetch, ___, __, totalCount] =
    useProfileGETFetch({
      endpointURL: partner.list,
      requestBody: {
        status: 'Pending',
        searchText: filter.search,
        limit,
        skip
      },
      refetchFlags: [filter, skip, limit],
      initialResponseValue: {
        data: []
      },
      formatResponseCallback: ({ data }) => data
    })

  const handleApprove = (id) => {
    setConfirmationLoading(true)
    makeProfilePOSTCall({
      urlPath: partner.approve,
      reqBody: { id },
      successCallBack: () => {
        successToast('Partner Approved')
        triggerRefetch()
      },
      errorCallBack: (err) => {
        failedToast(sanitizeResponseMessage(err?.message))
      },
      finalCallBack:()=>{
        setConfirmationLoading(false)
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
    }
  ]

  return (
    <div>
      <FilterWrapper
        fields={FILTER_FIELDS}
        filterState={filter}
        setFilter={setFilter}
        updateSkip={setSkip}
      />

      <div className='py-[18px]'>
        <PageLoader isLoading={isLoading}>
          <NoDataWrapper
            message={
              Object.values(filter)?.some((each) => each)
                ? 'No Requests available for this filter'
                : 'No Requests added yet start by adding one'
            }
            isEmpty={!isLoading && partnerList?.length === 0}
          >
            <GenericTable
              dataLoading={isLoading}
              data={partnerList}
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
                  key: 'name',
                  dataClassName:
                    'text-xs font-medium text-third_text hover:text-primary_text hover:font-[500]'
                },
                {
                  title: 'Contact Person',
                  key: 'contactName',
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
                  title: 'Full Address',
                  key: 'address',
                  dataClassName:
                    'text-xs font-medium text-third_text hover:text-primary_text hover:font-[500]'
                },

                {
                  title: '',
                  headerClassName: 'border-l border-card_border',
                  dataClassName: ' border-l border-card_border',
                  customComponent: (row) => {
                    return (
                      <div className='flex items-center justify-center gap-2.5'>
                        <SecondaryButton
                          onClick={() => {
                            setSelectedId(row._id)
                            setShowApproveConfirmationModal(true)
                          }}
                        >
                          Approve
                        </SecondaryButton>

                        <TableActions
                          haveDeleteAction
                          deleteActionParams={{
                            sectionName: row.name,
                            apiURL: partner.delete,
                            id: row?._id,
                            refetch: triggerRefetch
                          }}
                        />
                      </div>
                    )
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
        {showApproveConfirmationModal && (
          <ApproveConfirmationModal
            isPrimaryButtonLoading={confirmationLoading}
            isOpen={showApproveConfirmationModal}
            closeButtonClick={() => {
              setShowApproveConfirmationModal(false)
            }}
            onConfirm={() => {
              handleApprove(selectedId)
              setShowApproveConfirmationModal(false)
            }}
          />
        )}
      </div>
    </div>
  )
}
