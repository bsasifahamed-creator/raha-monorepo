import { useState } from 'react'
import { Master } from '@/components/Icons'
import Modal from '@/components/modal/Modal'
import { useAppForm } from '@/hooks/useAppForm'
import FormGroup from '@/components/form/FormGroup'
import { sanitizeResponseMessage } from '@/utils/stringUtils'
import { makeProfilePOSTCall } from '@/methods/APICallHandlers'
import { failedToast, successToast } from '@/methods/toastHelper'
import { FORM_FIELD_TYPES } from '@/constants/form/formFieldTypes'
import { affiliateTypeValidationSchema } from '@/methods/validation/affiliateTypeValidation'
import affiliate_type from '@/api/affiliate_type'

export default function AddAffiliateType({
  isOpen = false,
  setIsOpen = () => {},
  initialValues,
  successCall = () => {}
}) {
  const [submitLoading, setSubmitLoading] = useState(false)

  const {
    register,
    control,
    errors,
    isDirty,
    handleSubmit,
    setError,
  } = useAppForm({
    validation: affiliateTypeValidationSchema,
    defaultValues: {
      id: initialValues?._id,
      name: initialValues?.name,
    }
  })


  const handleOnSubmit = (values) => {
    setSubmitLoading(true)
    makeProfilePOSTCall({
      urlPath: affiliate_type.insert,
      reqBody: {
        id:initialValues?._id,
        name: values?.name,
      },
      successCallBack: () => {
        successToast(
          `Affiliate Type ${initialValues?._id ? 'Updated' : 'Added'} successfully`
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
      name: 'name',
      type: FORM_FIELD_TYPES.TEXT,
      label: 'Affiliate Type',
      placeholder: 'Enter Affiliate Type',
      colSpan: 1
    },
  
  ]

  return (
    <Modal
      isForm
      isOpen={isOpen}
      headerParams={{
        title: `${initialValues?._id ? 'Edit Affiliate Type' : 'Add Affiliate Type'}`,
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
            name: {
              required: 'Please Enter Affiliate Type',
              validate: (value) => {
                if (value.trim() === '') return 'Please enter valid Affiliate Type'
                return true
              }
            },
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
