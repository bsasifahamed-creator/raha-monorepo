'use client'

import { useState } from 'react'

import affiliate from '@/api/affiliate'
import { usePagination } from '@/hooks/usePagination'
import { useProfileGETFetch } from '@/hooks/useFetch'
import PageLoader from '@/components/loaders/PageLoader'
import GenericTable from '@/components/table/GenericTable'
import PageHeader from '@/components/layout/page/PageHeader'
import FilterWrapper from '@/components/filter/FilterWrapper'
import { sanitizeResponseMessage } from '@/utils/stringUtils'
import PageWrapper from '@/components/layout/page/PageWrapper'
import PageContent from '@/components/layout/page/PageContent'
import { makeProfilePOSTCall } from '@/methods/APICallHandlers'
import { DEFAULT_COUNTRY_CODE } from '@/constants/app/constants'
import { getTableSerialNumberColumn } from '@/utils/objectUtils'
import { failedToast, successToast } from '@/methods/toastHelper'
import NoDataWrapper from '@/components/layout/page/NoDataWrapper'
import GenericPagination from '@/components/table/GenericPagination'
import TableActions from '@/components/table/table-action/TableActions'
import { FILTER_FIELD_TYPES } from '@/constants/filter/filterFieldTypes'
import useAffiliateTypeOptions from '@/hooks/useAffiliateTypeOptions'

export default function page() {
  const [totalCount, setTotalCount] = useState()
  const [listData, setListData] = useState([])
  const [filter, setFilter] = useState({
    search: '',
    affiliateType: { label: '', value: '' }
  })

  const [limit, _, skip, setSkip] = usePagination(10)

  const { AffiliateTypeOptionsLoading, affiliateTypeOptions } =
    useAffiliateTypeOptions()
  const [isLoading] = useProfileGETFetch({
    endpointURL: affiliate.list,
    requestBody: {
      searchText: filter.search,
      affiliateTypeId: filter.affiliateType?.value,
      skip,
      limit
    },
    refetchFlags: [filter, skip, limit],
    successCallBack: (res) => {
      setListData(res?.data)
      setTotalCount(res?.totalCount)
    }
  })

  const handleToggle = (id, currentStatus) => {
    setListData((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, active: !currentStatus } : item
      )
    )

    makeProfilePOSTCall({
      urlPath: affiliate.toggle_active,
      reqBody: { id: id },
      successCallBack: () => {
        successToast('Status updated Successfully')
      },
      errorCallBack: (err) => {
        failedToast(sanitizeResponseMessage(err?.message))
        setListData((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, active: currentStatus } : item
          )
        )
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
      name: 'affiliateType',
      label: 'Affiliate Type',
      placeholder: 'Select any',
      options: affiliateTypeOptions,
      isLoading: AffiliateTypeOptionsLoading
    }
  ]

  return (
    <PageWrapper>
      <PageHeader title={'Affiliate'} />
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
                ? 'No Affilate available for this filter'
                : 'No Affiliate added yet start by adding one'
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
                  title: 'Affiliate',
                  key: 'name',
                  dataClassName:
                    'text-xs font-medium text-third_text hover:text-primary_text hover:font-[500]'
                },
                {
                  title: 'Location',
                  key: 'location',
                  dataClassName:
                    'text-xs font-medium text-third_text hover:text-primary_text hover:font-[500]'
                },
                {
                  title: 'Phone',
                  key: 'phoneNumber',
                  dataClassName:
                    'text-xs font-medium text-third_text hover:text-primary_text hover:font-[500]',
                  customComponent: (row) => (
                    <span>
                      {row.phoneNumber
                        ? `${DEFAULT_COUNTRY_CODE} ${row.phoneNumber}`
                        : ''}
                    </span>
                  )
                },
                {
                  title: 'Affiliate Type',
                  key: 'affiliateType',
                  dataClassName:
                    'text-xs font-medium text-third_text hover:text-primary_text hover:font-[500]',
                  customComponent: (row) => (
                    <span>{row.affiliateType?.name}</span>
                  )
                },
                {
                  title: 'TL Number',
                  key: 'tlNumber',
                  dataClassName:
                    'text-xs font-medium text-third_text hover:text-primary_text hover:font-[500]'
                },
                {
                  title: '',
                  headerClassName: 'border-l border-[#E3E6EA]',
                  dataClassName: 'flex gap-2.5 border-l border-[#E3E6EA]',
                  customComponent: (row) => {
                    return (
                        <TableActions
                          haveToggleAction
                          toggleActionParams={{
                            initialIsChecked: row.active,
                            onClick: () => {
                              handleToggle(row?._id, row.active)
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
      </PageContent>
    </PageWrapper>
  )
}
