import React, { useState } from 'react'

import affiliate from '@/api/affiliate'
import { useProfileGETFetch } from '@/hooks/useFetch'
import SummaryTableWrapper from './SummaryTableWrapper'
import PageLoader from '@/components/loaders/PageLoader'
import GenericTable from '@/components/table/GenericTable'
import { getTableSerialNumberColumn } from '@/utils/objectUtils'
import { DEFAULT_CURRENCY } from '@/constants/app/constants'

export default function TopAffiliatesTable() {
  const [listData, setListData] = useState()

  useProfileGETFetch({
    endpointURL: affiliate.list,
    requestBody: {
      limit: 5,
      skip: 0,
      includeSales: true
    },
    abortSameRequestFound: false,
    successCallBack: ({ data }) => {
      setListData(data)
    }
  })

  return (
    <SummaryTableWrapper title={'Top Affiliates'}>
      <PageLoader>
        <GenericTable
          dataLoading={false}
          data={listData}
          haveSlNo
          columns={[
            getTableSerialNumberColumn(0),
            {
              title: 'Affiliate',
              key: 'name'
            },
            {
              title: 'Location',
              key: 'location'
            },
            {
              title: 'Total Sale Amount',
              key: 'totalSaleAmount',
              customComponent: (row) => {
                return <>{`${DEFAULT_CURRENCY} ${row.totalSaleAmount}`}</>
              }
            }
          ]}
        />
      </PageLoader>
    </SummaryTableWrapper>
  )
}
