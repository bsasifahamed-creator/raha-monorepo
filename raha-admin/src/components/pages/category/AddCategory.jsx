import { useState, useEffect } from 'react'

import Plans from '../partner/Plans'
import category from '@/api/category'
import { usePlans } from '@/hooks/usePlans'
import { Master } from '@/components/Icons'
import Modal from '@/components/modal/Modal'
import { useAppForm } from '@/hooks/useAppForm'
import FormGroup from '@/components/form/FormGroup'
import makeFormData from '@/utils/form-utils/makeFormData'
import { sanitizeResponseMessage } from '@/utils/stringUtils'
import { makeProfilePOSTCall } from '@/methods/APICallHandlers'
import { failedToast, successToast } from '@/methods/toastHelper'
import { FORM_FIELD_TYPES } from '@/constants/form/formFieldTypes'
import { categoryValidationSchema } from '@/methods/validation/categoryValidation'

export default function AddCategory({
  isOpen = false,
  setIsOpen = () => {},
  initialValues,
  successCall = () => {}
}) {
  const [activePlan, setActivePlan] = useState('')
  const [submitLoading, setSubmitLoading] = useState(false)

  const { plans } = usePlans()

  const {
    register,
    control,
    errors,
    isDirty,
    handleSubmit,
    setError,
    clearErrors,
    setValue
  } = useAppForm({
    validation: categoryValidationSchema,
    defaultValues: {
      id: initialValues?._id,
      category: initialValues?.name,
      planId: initialValues?.planId,
      image: initialValues?.image
        ? {
            url: process.env.NEXT_PUBLIC_IMAGE_URL + initialValues?.image
          }
        : null
    }
  })

  useEffect(() => {
    if (initialValues?.plans?.length) {
      let planWithLowestTier = initialValues?.plans.reduce((prev, current) => {
        return current.tier < prev.tier ? current : prev
      })

      setActivePlan(planWithLowestTier._id)
      setValue('planId', planWithLowestTier._id)
    }
  }, [initialValues?.plans])

  const handleOnSubmit = (values) => {
    setSubmitLoading(true)

    const imageToSend =
      values.image instanceof File ? values.image : initialValues?.image

    makeProfilePOSTCall({
      urlPath: category.insert,
      reqBody: makeFormData({
        id: initialValues?._id,
        name: values?.category,
        image: imageToSend,
        planId: values?.planId || ''
      }),
      successCallBack: () => {
        successToast(
          `Category ${initialValues?._id ? 'Updated' : 'Added'} successfully`
        )
        successCall()
        setIsOpen(false)
      },
      errorCallBack: (err) => {
        failedToast(
          sanitizeResponseMessage(err?.message || 'something went wrong')
        )
      },
      finalCallBack: () => {
        setSubmitLoading(false)
      }
    })
  }

  const FORM_FIELDS = [
    {
      name: 'category',
      type: FORM_FIELD_TYPES.TEXT,
      label: 'Category',
      placeholder: 'Enter Category',
      colSpan: 1
    },
    {
      name: 'plan',
      type: FORM_FIELD_TYPES.CUSTOM,
      label: 'Choose Accepted Plans',
      colSpan: 2,
      customComponent: () => {
        return (
          <Plans
            plans={plans}
            activePlan={activePlan}
            onChange={(selectedPlan) => {
              clearErrors('planId')
              setActivePlan(selectedPlan)
              setValue('planId', selectedPlan, { shouldDirty: true })
            }}
          />
        )
      }
    },
    {
      name: 'image',
      label: '',
      type: FORM_FIELD_TYPES.IMAGE,
      placeholder: 'Upload Image',
      colSpan: 2
    }
  ]

  return (
    <Modal
      isForm
      isOpen={isOpen}
      headerParams={{
        title: `${initialValues?._id ? 'Edit Category' : 'Add Category'}`,
        icon: Master
      }}
      formParams={{ onSubmit: handleSubmit(handleOnSubmit) }}
    >
      <Modal.Body>
        <FormGroup
          control={control}
          errors={errors}
          register={register}
          fields={FORM_FIELDS}
          rules={{
            category: {
              required: 'Please enter category.',
              validate: (value) => {
                if (value.trim() === '') return 'Please enter valid label'
                return true
              }
            },
            image: {
              required: 'Please select an Image.'
            }
          }}
          setError={setError}
        />
      </Modal.Body>

      <Modal.Footer
        primaryButtonParams={{
          text: initialValues?._id ? 'Edit' : 'Add',
          onClick: () => {},
          disabled: !isDirty || submitLoading,
          isLoading: submitLoading,
          className: 'w-[86px]'
        }}
        askConfirmOnClose={isDirty}
        havePrimaryButton={true}
        haveCloseButton={true}
        closeModal={() => {
          setIsOpen(false)
        }}
        closeButtonParams={{
          type: 'button',
          text: 'Cancel',
          onClick: () => {
            setIsOpen(false)
          }
        }}
      />
    </Modal>
  )
}
