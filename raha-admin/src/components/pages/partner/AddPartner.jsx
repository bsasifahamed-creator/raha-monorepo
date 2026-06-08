import { useState, useEffect, useMemo } from 'react'
import partner from '@/api/partner'
import Plans from '../partner/Plans'
import { usePlans } from '@/hooks/usePlans'
import Modal from '@/components/modal/Modal'
import { useAppForm } from '@/hooks/useAppForm'
import FormGroup from '@/components/form/FormGroup'
import makeFormData from '@/utils/form-utils/makeFormData'
import { sanitizeResponseMessage } from '@/utils/stringUtils'
import { makeProfilePOSTCall } from '@/methods/APICallHandlers'
import { failedToast, successToast } from '@/methods/toastHelper'
import { FORM_FIELD_TYPES } from '@/constants/form/formFieldTypes'
import { partnerValidationSchema } from '@/methods/validation/partnerValidation'
import { Partner } from '@/components/Icons'
import FormStepper from '@/components/form-stepper/FormStepper'
import ModalFooter from '@/components/modal/ModalFooter'
import FormStepperFooter from '@/components/form-stepper/FormStepperFooter'
import MultiSelect from '@/components/inputs/MultiSelect'
import useCategoryOptions from '@/hooks/useCategoryOptions'
import TextEditor from '@/components/form/TextEditor'

export default function AddPartner({
  isOpen = false,
  setIsOpen = () => {},
  initialValues,
  successCall = () => {}
}) {
  const { categoryOptionsLoading, categoryOptions } = useCategoryOptions()
  const safeCategoryOptions = Array.isArray(categoryOptions)
    ? categoryOptions
    : []
  const initialPlanId = useMemo(() => {
    if (initialValues?.plans?.length > 0) {
      const lowestTierPlan = initialValues.plans.reduce((prev, curr) => {
        return (curr.tier < prev.tier) ? curr : prev
      }, initialValues.plans[0])
      return lowestTierPlan?._id
    }
    return ''
  }, [initialValues])

  const [activePlan, setActivePlan] = useState(initialPlanId)
  const [activeStepIndex, setActiveStepIndex] = useState(0)
  const [buttonLoading, setButtonLoading] = useState(false)
  const { plans } = usePlans()
  const {
    register,
    control,
    errors,
    handleSubmit,
    trigger,
    setError,
    clearErrors,
    setValue,
    watch
  } = useAppForm({
    validation: partnerValidationSchema,
    defaultValues: {
      id: initialValues?._id,
      name: initialValues?.name,
      contactName: initialValues?.contactName,
      longitude: initialValues?.location?.coordinates?.[0],
      latitude: initialValues?.location?.coordinates?.[1],
      email: initialValues?.email,
      phoneNumber: initialValues?.phoneNumber,
      categories: initialValues?.categories
        ? initialValues.categories
            .map((cat) => {
              const match = safeCategoryOptions.find(
                (c) => c.label === cat?.name
              )
              return match?.value
            })
            .filter(Boolean)
        : [],
      address: initialValues?.address,
      description: initialValues?.description,
      image: initialValues?.image
        ? {
            url: process.env.NEXT_PUBLIC_IMAGE_URL + initialValues?.image
          }
        : null,
      planId: initialPlanId
    }
  })

  useEffect(() => {
    if (initialValues?.categories && safeCategoryOptions.length > 0) {
      const mapped = initialValues.categories
        .map((cat) => {
          const match = safeCategoryOptions.find((c) => c.label === cat?.name)
          return match?.value
        })
        .filter(Boolean)
      setValue('categories', mapped, { shouldDirty: false })
    }
  }, [initialValues?.categories, safeCategoryOptions, setValue])

  const selectedCategories = watch('categories')
  const availablePlan = useMemo(() => {
    if (!selectedCategories || selectedCategories.length === 0) return []

    const selectedCategoryObjects = safeCategoryOptions.filter((cat) =>
      selectedCategories.includes(cat.value)
    )
    const planIds = selectedCategoryObjects.flatMap((cat) => cat.plans)
    const uniquePlanIds = [...new Set(planIds)]

    return plans.filter((p) => uniquePlanIds.includes(p.value))
  }, [selectedCategories, safeCategoryOptions, plans])

  const onSubmit = (values) => {
    setButtonLoading(true)
    const imageToSend =
      values.image instanceof File ? values.image : initialValues?.image
    makeProfilePOSTCall({
      urlPath: partner.insert,
      reqBody: makeFormData({
        id: initialValues?._id,
        name: values?.name,
        contactName: values?.contactName,
        email: values?.email,
        phoneNumber: values?.phoneNumber,
        categories: JSON.stringify(values?.categories),
        address: values?.address,
        latitude: values?.latitude,
        longitude: values?.longitude,
        description: values?.description,
        image: imageToSend,
        planId: values?.planId || ''
      }),
      successCallBack: () => {
        successToast(
          `Partner ${initialValues?._id ? 'Updated' : 'Added'} successfully`
        )
        successCall()
        setIsOpen(false)
      },
      errorCallBack: (err) => {
        failedToast(sanitizeResponseMessage(err?.message))
      },
      finalCallBack: () => {
        setButtonLoading(false)
      }
    })
  }

  const STEPS = [
    ...(initialValues?.id ? [] : []),
    ...[
      {
        title: 'Basic Details',
        fields: [
          {
            name: 'name',
            type: FORM_FIELD_TYPES.TEXT,
            label: 'Name',
            placeholder: 'Enter Name',
            colSpan: 1
          },
          {
            name: 'contactName',
            type: FORM_FIELD_TYPES.TEXT,
            label: 'Contact Person',
            placeholder: 'Enter Contact Person',
            colSpan: 1
          },
          {
            name: 'phoneNumber',
            type: FORM_FIELD_TYPES.NUMBER,
            label: 'Phone ',
            placeholder: 'Enter Phone Number',
            colSpan: 1
          },
          {
            name: 'email',
            type: FORM_FIELD_TYPES.EMAIL,
            label: 'Email',
            placeholder: 'Enter Email Address',
            colSpan: 1
          },
          {
            name: 'latitude',
            type: FORM_FIELD_TYPES.NUMBER,
            label: 'Location Latitude',
            placeholder: 'Enter Latitude of the Location',
            colSpan: 1
          },
          {
            name: 'longitude',
            type: FORM_FIELD_TYPES.NUMBER,
            label: 'Location Longitude',
            placeholder: 'Enter Longitude of the Location',
            colSpan: 1
          },
          {
            name: 'address',
            type: FORM_FIELD_TYPES.TEXT,
            label: 'Street Address',
            placeholder: 'Enter Street Address',
            colSpan: 1
          },
          {
            name: 'description',
            type: FORM_FIELD_TYPES.CUSTOM,
            label: 'Description',
            placeholder: 'Description',
            colSpan: 2,
            maxSize: 2,
            customComponent: ({ onChange: onFormChange, value: formValue }) => {
              return (
                <TextEditor
                  content={formValue || initialValues?.description}
                  onChange={(data) => {
                    onFormChange(data)
                    setValue('description', data, { shouldDirty: true })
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
      },
      {
        title: 'Select Categories',
        haveCustomOnSkip: true,
        fields: [
          {
            name: 'categories',
            type: FORM_FIELD_TYPES.CUSTOM,
            colSpan: 2,
            customComponent: ({ value, onChange }) => (
              <MultiSelect
                value={value || []}
                dataLoading={categoryOptionsLoading}
                onChange={(newValue) => onChange(newValue)}
                items={safeCategoryOptions}
                title='Select Categories'
                setErrors={setError}
                clearErrors={clearErrors}
              />
            )
          }
        ]
      },
      {
        title: 'Plan Details',
        haveCustomOnSkip: true,
        fields: [
          {
            name: 'plan',
            type: FORM_FIELD_TYPES.CUSTOM,
            label: 'Choose Accepted Plans',
            colSpan: 2,
            customComponent: () => {
              return (
                <>
                  <Plans
                    plans={availablePlan}
                    activePlan={activePlan}
                    onChange={(selectedPlan) => {
                      clearErrors('planId')
                      setActivePlan(selectedPlan)
                      setValue('planId', selectedPlan, { shouldDirty: true })
                    }}
                  />
                  {errors?.planId && (
                    <div className='mt-2 text-xs text-red-700'>
                      {errors.planId.message}
                    </div>
                  )}
                </>
              )
            }
          }
        ]
      }
    ]
  ]

  return (
    <Modal
      isForm
      isOpen={isOpen}
      headerParams={{
        title: `${initialValues?._id ? 'Edit Partner' : 'Add Partner'} `,
        icon: Partner
      }}
      formParams={{ onSubmit: handleSubmit(onSubmit) }}
    >
      <Modal.Body>
        <FormStepper
          steps={STEPS}
          activeStepIndex={activeStepIndex}
          onStepClick={(index) => setActiveStepIndex(index)}
        />
        <FormGroup
          fields={STEPS[activeStepIndex]?.fields}
          control={control}
          errors={errors}
          register={register}
          setError={setError}
        />
      </Modal.Body>

      <ModalFooter>
        <FormStepperFooter
          primaryButtonParams={{ isLoading: buttonLoading }}
          activeStepIndex={activeStepIndex}
          setActiveStepIndex={setActiveStepIndex}
          steps={STEPS}
          nextText='Next'
          closeModal={() => setIsOpen(false)}
          validate={trigger}
          setValue={setValue}
        />
      </ModalFooter>
    </Modal>
  )
}
