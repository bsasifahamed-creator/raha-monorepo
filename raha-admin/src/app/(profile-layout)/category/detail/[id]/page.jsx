'use client'
import { useParams } from 'next/navigation'
import category from '@/api/category'
import PlanBadge from '@/components/badge/PlanBadge'
import { useProfileGETFetch } from '@/hooks/useFetch'
import PageLoader from '@/components/loaders/PageLoader'
import GenericTable from '@/components/table/GenericTable'
import PageHeader from '@/components/layout/page/PageHeader'
import BackToPage from '@/components/layout/page/BackToPage'
import PageContent from '@/components/layout/page/PageContent'
import PageWrapper from '@/components/layout/page/PageWrapper'
import CategoryCard from '@/components/pages/category/CategoryCard'

const Index = () => {
  const { id } = useParams()
  const [isLoading, categoryDetail] = useProfileGETFetch({
    endpointURL: category.detail,
    requestBody: { id },
    formatResponseCallback: ({ data }) => data
  })

  const listData = (() => {
    const category = categoryDetail
    if (!category || !category.plans) return []
    const core = category.plans.find((p) => p.name === 'Core') || {}
    const pulse = category.plans.find((p) => p.name === 'Pulse') || {}
    const zenith = category.plans.find((p) => p.name === 'Zenith') || {}

    return [
      {
        label: 'Discount',
        core:
          core.discountPercentage != null ? `${core.discountPercentage}%` : '-',
        pulse:
          pulse.discountPercentage != null
            ? `${pulse.discountPercentage}%`
            : '-',
        zenith:
          zenith.discountPercentage != null
            ? `${zenith.discountPercentage}%`
            : '-'
      },
      {
        label: 'Benefits',
        core: core.benefits || [],
        pulse: pulse.benefits || [],
        zenith: zenith.benefits || []
      }
    ]
  })()

  return (
    <PageWrapper>
      <PageHeader title={'Category'}></PageHeader>
      <PageContent>
        <BackToPage />
        <PageLoader isLoading={isLoading}>
          <div className='flex h-full w-full items-center gap-2 rounded-3xl bg-[#FFFFFF] shadow-md'>
            <CategoryCard data={categoryDetail} />
          </div>
          <p className='text-primary_text text-lg font-semibold'>Benefits</p>

          <GenericTable
            dataLoading={false}
            data={listData}
            haveSlNo
            columns={[
              {
                title: '',
                key: 'label',
                dataClassName:
                  'w-[96px] bg-[#F2F3F3] py-[16px] font-[600] text-xs text-primary_text align-top ' 
              },
              {
                title: '',
                key: 'core',
                 customHeader: () => (
                  <div className='flex justify-center'>
                    <PlanBadge plan='Core' />
                  </div>
                ),

                dataClassName:
                  'text-xs font-[500] text-[#535C79] border-l border-[#F0F2F5] p-0',
                customComponent: (row) => {
                  const coreData = row?.core

                  if (row.label === 'Discount')
                    return (
                      <span className='text-primary_text px-3 text-xs font-semibold'>
                        {coreData}
                      </span>
                    )
                  if (Array.isArray(coreData) && coreData.length > 0) {
                    return (
                      <div>
                        {coreData.map((data, id) => (
                          <div
                            className='flex flex-col border-b border-[#F0F2F5] px-3 py-[8.5px]'
                            key={id}
                          >
                            <p className='text-primary_text text-xs font-medium'>
                              {data.name}
                            </p>
                            <p className='text-secondary_text text-[10px] font-normal'>
                              {data.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    )
                  }
                }
              },
              {
                title: '',
                key: 'pulse',
                customHeader: () => (
                  <div className='flex justify-center'>
                    <PlanBadge plan='Pulse' />
                  </div>
                ),
                dataClassName:
                  ' text-xs font-[500] text-[#535C79] border-l border-[#F0F2F5] p-0',
                customComponent: (row) => {
                  const pulseData = row?.pulse

                  if (row.label === 'Discount')
                    return (
                      <span className='text-primary_text px-3 text-xs font-semibold'>
                        {pulseData}
                      </span>
                    )
                  if (Array.isArray(pulseData) && pulseData.length > 0) {
                    return (
                      <div>
                        {pulseData.map((data, id) => (
                          <div
                            className='flex flex-col border-b border-[#F0F2F5] px-3 py-[8.5px]'
                            key={id}
                          >
                            <p className='text-primary_text text-xs font-medium'>
                              {data.name}
                            </p>
                            <p className='text-secondary_text text-[10px] font-normal'>
                              {data.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    )
                  }
                }
              },
              {
                title: '',
                customHeader: () => (
                  <div className='flex justify-center'>
                    <PlanBadge plan='Zenith' />
                  </div>
                ),
                key: 'zenith',
                dataClassName:
                  ' text-xs font-[500] text-[#535C79] border-l border-[#F0F2F5] p-0',
                customComponent: (row) => {
                  const zenithData = row?.zenith

                  if (row.label === 'Discount')
                    return (
                      <span className='text-primary_text px-3 text-xs font-semibold'>
                        {zenithData}
                      </span>
                    )
                  if (Array.isArray(zenithData) && zenithData.length > 0) {
                    return (
                      <div>
                        {zenithData.map((data, id) => (
                          <div
                            className='flex flex-col border-b border-[#F0F2F5] px-3 py-[8.5px]'
                            key={id}
                          >
                            <p className='text-primary_text text-xs font-medium'>
                              {data.name}
                            </p>
                            <p className='text-secondary_text text-[10px] font-normal'>
                              {data.description}
                            </p>
                          </div>
                        ))}
                      </div>
                    )
                  }
                }
              }
            ]}
          />
        </PageLoader>
      </PageContent>
    </PageWrapper>
  )
}

export default Index
