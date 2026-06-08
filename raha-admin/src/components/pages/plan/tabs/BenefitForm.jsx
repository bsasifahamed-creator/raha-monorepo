import { useEffect, useRef, useState } from 'react'
import { useParams } from 'next/navigation'

import plan_benefit from '@/api/plan_benefit'
import { useAppForm } from '@/hooks/useAppForm'
import FormGroup from '@/components/form/FormGroup'
import InputField from '@/components/inputs/InputField'
import { sanitizeResponseMessage } from '@/utils/stringUtils'
import { makeProfilePOSTCall } from '@/methods/APICallHandlers'
import { failedToast, successToast } from '@/methods/toastHelper'
import { FORM_FIELD_TYPES } from '@/constants/form/formFieldTypes'

import {
  AddIcon,
  CrossIcon,
  Loader,
  SuccessTick,
  Tick
} from '@/components/Icons'

const BenefitForm = ({
  discountPercentage,
  selectedCategory,
  editBenefit,
  triggerRefetch
}) => {
  const [status, setStatus] = useState('idle')
  const [isEditing, setIsEditing] = useState(false)
  const topRef = useRef(null)
  const { id } = useParams()

  const {
    register,
    control,
    errors,
    handleSubmit,
    setError,
    setValue,
    trigger
  } = useAppForm()

  useEffect(() => {
    if (editBenefit) {
      setIsEditing(true)
      setValue('heading', editBenefit?.name || '')
      setValue('description', editBenefit?.description || '')
      topRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      setIsEditing(false)
      setValue('heading', '')
      setValue('description', '')
    }
  }, [editBenefit])

  useEffect(() => {
    if (discountPercentage !== null && discountPercentage !== undefined) {
      setValue('discount', discountPercentage, { shouldDirty: false })
    }
  }, [discountPercentage])

  const DISCOUNT_FORM_FIELDS = [
    {
      name: 'discount',
      type: FORM_FIELD_TYPES.CUSTOM,
      label: 'Discount Percentage',
      placeholder: 'Percentage',
      labelClassName: 'text-black ',

      customComponent: () => {
        return (
          <InputField
            name={'discount'}
            type={'number'}
            className='text-primary_text border border-[#C8C8C8] shadow-[0px_1px_3px_0px_rgba(25,33,61,0.1)]'
            inputFieldClassName='text-[22px] font-semibold py-[6.5px] px-xs placeholder:text-xs'
            appendIcon={() => (
              <>
                {status === 'loading' && (
                  <div className='my-auto animate-spin text-[#A3A3A3]'>
                    <Loader />
                  </div>
                )}

                {status === 'success' && (
                  <div className='my-auto'>
                    <SuccessTick />
                  </div>
                )}

                {status === 'idle' && (
                  <div className='text-primary_text my-auto text-[22px] font-semibold'>
                    %
                  </div>
                )}
              </>
            )}
            registerFn={register('discount', {
              onChange: handleChange
            })}
            placeholder={'Percentage'}
          />
        )
      }
    }
  ]

  const BENEFIT_FORM_FIELDS = [
    {
      name: 'heading',
      type: FORM_FIELD_TYPES.TEXT,
      label: 'Benefit Heading',
      placeholder: 'Enter Benefit Heading'
    },
    {
      name: 'description',
      label: 'Benefit Description',
      type: FORM_FIELD_TYPES.TEXT,
      placeholder: 'Enter Benefit Description'
    }
  ]

  const onSubmit = (values) => {
    const payload = {
      name: values?.heading,
      description: values?.description,
      plan: id,
      category: selectedCategory?.value
    }

    if (isEditing && editBenefit?._id) {
      payload.benefitId = editBenefit._id
    }

    makeProfilePOSTCall({
      urlPath: plan_benefit.insert,
      reqBody: payload,
      successCallBack: () => {
        successToast(
          isEditing
            ? 'Benefit Updated Successfully'
            : 'Benefit Added Successfully'
        )
        triggerRefetch()
        setValue('heading', '')
        setValue('description', '')
      },
      errorCallBack: (err) => {
        failedToast(
          sanitizeResponseMessage(err?.message || 'Something went wrong')
        )
      }
    })
  }

  const handleCancelEdit = () => {
    setIsEditing(false)
    setValue('heading', '')
    setValue('description', '')
  }

  const saveDiscount = async (value) => {
    setStatus('loading')

    const payload = {
      discountPercentage: value,
      plan: id,
      category: selectedCategory?.value
    }

    try {
      await makeProfilePOSTCall({
        urlPath: plan_benefit.insert,
        reqBody: payload,
        successCallBack: (responseData) => {
          setStatus('success')

          setTimeout(() => {
            setStatus('idle')
          }, 1500)
          successToast(responseData.message)
        },
        errorCallBack: (err) => {
          setStatus('idle')
          failedToast(
            sanitizeResponseMessage(err?.message || 'Something went wrong')
          )
        }
      })
    } catch (err) {
      setStatus('idle')
    }
  }

  let typingTimer
  const handleChange = async (e) => {
    const value = e.target.value
    clearTimeout(typingTimer)
    typingTimer = setTimeout(async () => {
      const isValid = await trigger('discount')
      if (!isValid) return
      saveDiscount(value)
    }, 1000)
  }

  return (
    <div className='grid grid-cols-1 gap-4.5 md:grid-cols-4'>
      <div className='rounded-xl p-2 sm:col-span-1'>
        <FormGroup
          control={control}
          errors={errors}
          register={register}
          fields={DISCOUNT_FORM_FIELDS}
          setError={setError}
          className='placeholder:text-primary md:grid-cols-1'
          rules={{
            discount: {
              validate: (value) => {
                if (value === '' || value === undefined || value === null)
                  return 'Please enter valid discount'

                const num = Number(value)
                if (isNaN(num)) return 'Please Enter a Number'
                if (num > 100)
                  return 'Discount Percentage Should be less than 100'
                if (num < 0)
                  return 'Discount Percentage Should be greater than 0'

                return true
              }
            }
          }}
        />
      </div>

      <form
        className='flex w-full sm:col-span-3'
        ref={topRef}
        onSubmit={handleSubmit(onSubmit)}
      >
        <div className='flex w-full rounded-xl bg-[#F5F5F5] p-2'>
          <div className='w-full'>
            <FormGroup
              control={control}
              errors={errors}
              register={register}
              fields={BENEFIT_FORM_FIELDS}
              setError={setError}
            />
          </div>

          <div className='ml-[8px] flex items-end justify-end'>
            {!isEditing ? (
              <button
                type='submit'
                className='flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-[8px] bg-gradient-to-b from-[#2C2C2C] to-[#4B4B4B]'
              >
                <AddIcon />
              </button>
            ) : (
              <div className='flex gap-2'>
                <button
                  type='submit'
                  className='flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-[8px] bg-gradient-to-b from-[#2C2C2C] to-[#4B4B4B]'
                >
                  <Tick />
                </button>
                <button
                  onClick={handleCancelEdit}
                  className='flex h-[42px] w-[42px] cursor-pointer items-center justify-center rounded-[8px] bg-[#D7D7D7] from-[#2C2C2C] to-[#4B4B4B] hover:bg-gradient-to-b hover:text-[#D7D7D7]'
                >
                  <CrossIcon />
                </button>
              </div>
            )}
          </div>
        </div>
      </form>
    </div>
  )
}

export default BenefitForm
