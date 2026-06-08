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
import PageWrapper from '@/components/layout/page/PageWrapper'
import AddPartner from '@/components/pages/partner/AddPartner'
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
      partner: 'City Hospital',
      category: 'Hospital',
      date: '20 July 2025',
      visits: 20,
      location: 'Malappuram',
      image: '/images/partnerImage.png',
      plans: ['Core', 'Zenith']
    },
    {
      id: 78549,
      partner: 'City Hospital',
      date: '20 July 2025',
      visits: 1,
      category: 'Gym',
      location: 'Perinthalmanna',
      plans: ['Core', 'Pulse', 'Zenith']
    },
    {
      id: 78550,
      partner: 'City Hospital',
      date: '20 July 2025',
      visits: 10,
      category: 'Lab',
      location: 'Perinthalmanna',
      plans: ['Pulse', 'Zenith']
    },
    {
      id: 78551,
      partner: 'City Hospital',
      date: '20 July 2025',
      visits: 30,
      category: 'Wellness',
      location: 'Perinthalmanna',
      plans: ['Core', 'Pulse']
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
      name: 'category',
      label: 'category',
      placeholder: 'Select any'
    },
    {
      type: FILTER_FIELD_TYPES.SELECT,
      name: 'partner',
      label: 'partner',
      placeholder: 'Select any'
    },
    {
      type: FILTER_FIELD_TYPES.SELECT,
      name: 'plan',
      label: 'plan',
      placeholder: 'Select any'
    }
  ]

  return (
    <PageWrapper>
      <PageHeader title={'Partner Redemption'}>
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
                  dataClassName:
                    'text-[12px] font-medium text-third_text hover:text-primary_text'
                },
                {
                  title: 'Partner',
                  key: 'partner',
                  customComponent: (row) => (
                    <div className='flex items-center gap-3'>
                      <img
                        src={row?.image || '/images/partnerImage.png'}
                        alt={'image'}
                        className='h-10 w-10 rounded object-cover'
                      />
                      <div className='flex flex-col'>
                        <span className='text-third_text text-[12px] font-medium'>
                          {row?.partner}
                        </span>
                        <span className='text-secondary_text text-[10px] font-normal'>
                          {row?.location}
                        </span>
                      </div>
                    </div>
                  )
                },
                {
                  title: 'No.of Visits',
                  key: 'visits',
                  dataClassName:
                    'text-[12px] w-[284px] font-medium text-third_text hover:text-primary_text'
                },
                {
                  title: 'Accepted Plans',
                  key: 'plans',
                  customComponent: (row) => (
                    <div className='flex gap-[2px]'>
                      {row.plans.map((plan, index) => (
                        <PlanBadge key={index} plan={plan} />
                      ))}
                    </div>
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
