'use client'
import { useState } from 'react'
import { useParams } from 'next/navigation'
import plan from '@/api/plan'
import Sidebar from '@/components/pages/plan/Sidebar'
import Content from '@/components/pages/plan/Content'
import { useProfileGETFetch } from '@/hooks/useFetch'
import PageLoader from '@/components/loaders/PageLoader'
import useCategoryOptions from '@/hooks/useCategoryOptions'
import CardHolder from '@/components/pages/plan/CardHolder'
import PageHeader from '@/components/layout/page/PageHeader'
import BackToPage from '@/components/layout/page/BackToPage'
import { DEFAULT_CURRENCY } from '@/constants/app/constants'
import PageWrapper from '@/components/layout/page/PageWrapper'
import PageContent from '@/components/layout/page/PageContent'
import EditPlanAmount from '@/components/pages/plan/EditPlanAmount'
import { EditIcon } from '@/components/Icons'

export default function page() {
  const { id } = useParams()

  const [selectedCategory, setSelectedCategory] = useState(null)
  const [editModal, setEditModal] = useState(false)
  const [filter, setFilter] = useState({
    search: '',
    status: null
  })

  const [planDetailLoading, planDetail, isError, triggerRefetch] =
    useProfileGETFetch({
      endpointURL: plan.detail,
      requestBody: {
        id    
      },
      formatResponseCallback: ({ data }) => data
    })

  const { categoryOptionsLoading, categoryOptions } = useCategoryOptions({
    requestBody: {
      planId: id,
      searchText: filter.search
    },
    refetchFlags: [filter]
  })

  const selectedPlan = planDetail?.name

  return (
    <PageWrapper>
      <PageHeader title={'Plan'} />
      <PageContent>
        <BackToPage />
        <PageLoader isLoading={planDetailLoading}>
          <div className='flex w-full flex-col items-center gap-4 rounded-2xl bg-white p-4 shadow-[0px_2px_14px_rgba(0,0,0,0.1)] sm:flex-row'>
            <div className='w-[156px]'>
              {selectedPlan ? (
                <CardHolder
                  name={selectedPlan}
                  className='cursor-default border-none p-0 shadow-none'
                />
              ) : (
                <p className='text-center text-sm text-gray-500'>
                  No cards added
                </p>
              )}
            </div>
            <div className='flex w-full flex-col gap-4'>
              <div className='flex items-center justify-between'>
                <div className='font-semibold'>{selectedPlan} Plan Details</div>
                <button onClick={() => setEditModal(true)}>
                  <div className='flex gap-2 cursor-pointer'>
                    <EditIcon />
                    <div className='text-xs font-medium text-[#5500BD]'>
                      Edit
                    </div>
                  </div>
                </button>
              </div>

              <div className='grid gap-3 rounded-xl border border-[#EBEBEB] bg-[#F5F5F5] p-3 md:grid-cols-2'>
                <div className='flex items-center justify-between rounded-lg bg-white p-2.5'>
                  <div className='text-sm text-[#535C79]'>Plan Amount</div>
                  <div className='text-sm font-semibold'>
                    {DEFAULT_CURRENCY} {planDetail?.amount}
                  </div>
                </div>
                <div className='flex items-center justify-between rounded-lg bg-white p-2.5'>
                  <div className='text-sm text-[#535C79]'>Affiliate Amount</div>
                  <div className='text-sm font-semibold'>
                    {DEFAULT_CURRENCY} {planDetail?.affiliateAmount}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className='flex gap-[10px] rounded-[16px] border border-[#DFDFDF] bg-white p-[12px] shadow'>
            <Sidebar
              categoryOptions={categoryOptions}
              onSelectedCategory={setSelectedCategory}
              onSearchChange={(value) =>
                setFilter((prev) => ({ ...prev, search: value }))
              }
            />
            {selectedCategory && (
              <Content
                planDetail={planDetail}
                selectedCategory={selectedCategory}
              />
            )}
          </div>
        </PageLoader>
        {editModal && (
          <EditPlanAmount
            isOpen={editModal}
            setIsOpen={setEditModal}
            triggerRefetch={triggerRefetch}
            initialValues={{
              amount: planDetail?.amount,
              affiliateAmount: planDetail?.affiliateAmount
            }}
          />
        )}
      </PageContent>
    </PageWrapper>
  )
}
