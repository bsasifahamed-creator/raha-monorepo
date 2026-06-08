'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'

import Tabs from '@/components/tabs/Tabs'
import { PrimaryButton } from '@/components/button/Button'
import useCategoryOptions from '@/hooks/useCategoryOptions'
import PageHeader from '@/components/layout/page/PageHeader'
import PageWrapper from '@/components/layout/page/PageWrapper'
import AddPartner from '@/components/pages/partner/AddPartner'
import PageContent from '@/components/layout/page/PageContent'
const Requests = dynamic(
  () => import('@/components/pages/partner/tabs/Requests'),
  { ssr: false }
)
const Partners = dynamic(
  () => import('@/components/pages/partner/tabs/Partners'),
  { ssr: false }
)

export default function PartnerPage() {
  const [addModal, setAddModal] = useState(false)
  const [refetchPartner, setRefetchPartner] = useState(false)

  const { categoryOptionsLoading, categoryOptions } = useCategoryOptions()

  const PARTNER_DETAIL_TABS = [
    {
      title: 'Partners',
      tabkey: 'partners',
      component: Partners
    },
    {
      title: 'New Requests',
      tabkey: 'requests',
      component: Requests
    }
  ]

  return (
    <PageWrapper>
      <PageHeader title='Partner'>
        <PrimaryButton
          text='Add Partner'
          onClick={() => setAddModal(true)}
          className='leading-4'
        />
      </PageHeader>

      <PageContent>
        <Tabs
          tabs={PARTNER_DETAIL_TABS}
          tabParams={{ refetchPartner }}
          className='gap-4.5'
        />
      </PageContent>

      {addModal && (
        <AddPartner
          isOpen={addModal}
          setIsOpen={setAddModal}
          successCall={() => setRefetchPartner((prev) => !prev)}
          categoryOptions={categoryOptions}
          categoryOptionsLoading={categoryOptionsLoading}
        />
      )}
    </PageWrapper>
  )
}
