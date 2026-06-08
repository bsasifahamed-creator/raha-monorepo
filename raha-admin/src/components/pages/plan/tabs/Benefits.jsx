'use client'
import React, { useState } from 'react'
import BenefitForm from './BenefitForm'
import EditableCard from '../EditableCard'
import { useParams } from 'next/navigation'
import plan_benefit from '@/api/plan_benefit'
import { useProfileGETFetch } from '@/hooks/useFetch'
import { sanitizeResponseMessage } from '@/utils/stringUtils'
import { makeProfilePOSTCall } from '@/methods/APICallHandlers'
import { failedToast, successToast } from '@/methods/toastHelper'
import NoDataWrapper from '@/components/layout/page/NoDataWrapper'
import PageLoader from '@/components/loaders/PageLoader'

export default function Benefits({ selectedCategory }) {
  const { id } = useParams()
  const [benefits, setBenefits] = useState([])
  const [editBenefit, setEditBenefit] = useState(null)
  const [discountPercentage, setDiscountPercentage] = useState()

  const [loading, planBenefit, isError, triggerRefetch] = useProfileGETFetch({
    endpointURL: plan_benefit.detail,
    requestBody: {
      planId: id,
      categoryId: selectedCategory?.value
    },
    refetchFlags: [selectedCategory?.value],
    successCallBack: ({ data }) => {
      setBenefits(data?.benefits ?? [])
      setDiscountPercentage(data?.discountPercentage ?? 0)
    },
    errorCallBack: (err) => {
      failedToast(sanitizeResponseMessage(err?.message))
    }
  })

  const handleEdit = (benefitItem) => {
    setEditBenefit(benefitItem)
  }

  const handleCancelEdit = () => setEditBenefit(null)

  const handleDelete = async (index) => {
    const benefitToDelete = benefits[index]

    if (!benefitToDelete?._id) return
    await makeProfilePOSTCall({
      urlPath: plan_benefit.delete,
      reqBody: {
        benefitId: benefitToDelete._id,
        plan: id,
        category: selectedCategory?.value
      },
      successCallBack: (responseData) => {
        successToast('Benefit deleted successfully!')
        triggerRefetch()
      },
      errorCallBack: (err) => {
        failedToast(sanitizeResponseMessage(err?.message))
      }
    })
  }

  return (
    <div className='flex w-full flex-col gap-4.5'>
      <BenefitForm
        discountPercentage={discountPercentage}
        selectedCategory={selectedCategory}
        editBenefit={editBenefit}
        clearEdit={handleCancelEdit}
        triggerRefetch={triggerRefetch}
      />
      <PageLoader isLoading={loading}>
        <NoDataWrapper message={'No benefits found'} isEmpty={!benefits.length}>
          <div className='grid grid-cols-2 gap-2'>
            {benefits?.map((item, index) => (
              <EditableCard
                onDelete={() => handleDelete(index)}
                onEdit={() => handleEdit(item)}
                key={index}
                data={item}
              />
            ))}
          </div>
        </NoDataWrapper>
      </PageLoader>
    </div>
  )
}
