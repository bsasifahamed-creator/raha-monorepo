import { useState, useEffect } from 'react'
import { Master } from '@/components/Icons'
import Modal from '@/components/modal/Modal'
import { useAppForm } from '@/hooks/useAppForm'
import FormGroup from '@/components/form/FormGroup'
import { sanitizeResponseMessage } from '@/utils/stringUtils'
import { makeProfilePOSTCall } from '@/methods/APICallHandlers'
import { failedToast, successToast } from '@/methods/toastHelper'
import { FORM_FIELD_TYPES } from '@/constants/form/formFieldTypes'
import plan from '@/api/plan'
import { useParams } from 'next/navigation'

export default function EditPlanAmount({
  isOpen = false,
  setIsOpen = () => {},
  initialValues,
  successCall = () => {},
  triggerRefetch
}) {
  const [loading, setLoading] = useState(false)
  const {
    register,
    control,
    errors,
    isDirty,
    dirtyFields,
    handleSubmit,
    reset
  } = useAppForm({
    defaultValues: initialValues
  })

  const FORM_FIELDS = [
    {
      name: 'amount',
      type: FORM_FIELD_TYPES.NUMBER,
      label: 'Plan Amount',
      placeholder: 'Enter Plan Amount'
    },
    {
      name: 'affiliateAmount',
      label: 'Affiliate Amount',
      type: FORM_FIELD_TYPES.NUMBER,
      placeholder: 'Enter Affiliate Amount'
    }
  ]
  const { id } = useParams()
  useEffect(() => {
    reset(initialValues)
  }, [initialValues, reset])

  const handleOnSubmit = (values) => {
    setLoading(true)
    makeProfilePOSTCall({
      urlPath: plan.insert,
      reqBody: {
        id: id,
        amount: values?.amount,
        affiliateAmount: values?.affiliateAmount
      },
      successCallBack: (res) => {
        successToast(res.message)
        setIsOpen(false)
        triggerRefetch()
      },
      errorCallBack: (error) => {
        failedToast(
          sanitizeResponseMessage(
            error.message || 'Failed to add Plan Amount and Affiliate Amount.'
          )
        )
      },
      finalCallBack: () => {
        setLoading(false)
      }
    })
  }

  return (
    <Modal
      isForm
      isOpen={isOpen}
      headerParams={{
        title: `Edit`,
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
            amount: {
              required: 'Please enter Amount',
              validate: (value) => {
                if (value === null || value === undefined || value === '') {
                  return 'Please enter valid Amount'
                }
                return true
              }
            },
            affiliateAmount: {
              required: 'Please enter Amount',
              validate: (value) => {
                if (value === null || value === undefined || value === '') {
                  return 'Please enter valid Amount'
                }
                return true
              }
            }
          }}
        />
      </Modal.Body>

      <Modal.Footer
        primaryButtonParams={{
          text: 'Edit',
          type: 'Submit',
          isLoading: loading,
          disabled: !isDirty || loading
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
