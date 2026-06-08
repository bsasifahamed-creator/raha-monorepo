'use client'
import { useState } from 'react'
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
import NoDataWrapper from '@/components/layout/page/NoDataWrapper'
import GenericPagination from '@/components/table/GenericPagination'
import TableActions from '@/components/table/table-action/TableActions'
import { FILTER_FIELD_TYPES } from '@/constants/filter/filterFieldTypes'
import affiliate_type from '@/api/affiliate_type'
import { makeProfilePOSTCall } from '@/methods/APICallHandlers'
import { failedToast, successToast } from '@/methods/toastHelper'
import { sanitizeResponseMessage } from '@/utils/stringUtils'
import AddAffiliateType from '@/components/pages/affiliateType/AddAffiliateType'

export default function page() {
  const [totalCount, setTotalCount] = useState()
  const [addModal, setAddModal] = useState(false)
  const [filter, setFilter] = useState({
    search: ''
  })
  const [limit, _, skip, setSkip] = usePagination(10)
  const [isLoading, list, isError, triggerRefetch] = useProfileGETFetch({
    endpointURL: affiliate_type.list,
    requestBody: {
      searchText: filter.search,
      limit,
      skip
    },
    refetchFlags: [filter, skip, limit],
    formatResponseCallback: ({ data }) => data,
    successCallBack: (res) => {
      setTotalCount(res?.totalCount)
    }
  })

  const handleToggle = (id) => {
    makeProfilePOSTCall({
      urlPath: affiliate_type.toggle_active,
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
    }
  ]

  return (
    <PageWrapper>
      <PageHeader title={'Affiliate Types'}>
        <PrimaryButton
          onClick={() => setAddModal({ open: true, initialValues: null })}
          className={'leading-4'}
          text={'Add Affiliate Type'}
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
                ? 'No Affiliate Type available for this filter'
                : 'No Affiliate Type added yet start by adding one'
            }
            isEmpty={!isLoading && list?.length === 0}
          >
            <GenericTable
              dataLoading={isLoading}
              data={list}
              haveSlNo
              columns={[
                getTableSerialNumberColumn(skip),
                {
                  title: 'ID',
                  key: 'refNo',
                  headerClassName: 'w-[102px]',
                  dataClassName:
                    'text-xs font-medium text-third_text hover:text-primary_text hover:font-[500] w-[102px]'
                },
                {
                  title: 'Affiliate Type',
                  key: 'name',
                  dataClassName:
                    'text-xs font-medium text-third_text hover:text-primary_text hover:font-[500]'
                },
                {
                  title: '',
                  headerClassName: 'border-l border-card_border w-[108px]',
                  dataClassName: ' border-l border-card_border w-[108px]',
                  customComponent: (row) => {
                    return (
                      <TableActions
                        haveDeleteAction
                        deleteActionParams={{
                          sectionName: row.name,
                          apiURL: affiliate_type.delete,
                          id: row?._id,
                          refetch: triggerRefetch
                        }}
                        haveEditAction
                        editActionParams={{
                          onClick: () => {
                            setAddModal({ initialValues: row })
                          }
                        }}
                        haveToggleAction
                        toggleActionParams={{
                          initialIsChecked: row?.active,
                          onClick: () => {
                            handleToggle(row?._id, row?.active)
                          }
                        }}
                      />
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
          <AddAffiliateType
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
