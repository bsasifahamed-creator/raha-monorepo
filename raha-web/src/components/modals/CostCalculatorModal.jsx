'use client'

import { useState } from 'react'
import { toast } from 'sonner'

import plan from '@/api/plan'
import category from '@/api/category'
import { Select } from '../ui/select'
import InputField from '../core/InputField'
import MainButton from '../core/MainButton'
import plan_benefit from '@/api/plan_benefit'
import { Dialog } from '@/components/ui/dialog'
import CountUpNumber from '../core/CountUpNumber'
import { useGeneralGETFetch } from '@/hooks/useFetch'
import { DEFAULT_CURRENCY } from '@/constants/app-constants'

export default function CostCalculatorModal({
  buttonText = '',
  buttonClassName = ''
}) {
  const [isModalOpen, setModalOpen] = useState(false)
  const [discountPercentage, setDiscountPercentage] = useState(0)
  const [costCalculatorData, setCostCalculatorData] = useState({
    planId: '',
    categoryId: '',
    estimatedBill: ''
  })

  // Fetch Plan List
  const { data: planList } = useGeneralGETFetch({
    endpointURL: plan.list,
    skipFlag: !isModalOpen,
    errorCallBack: (error) =>
      toast.error(error?.message || 'Something went wrong')
  })

  // Fetch Category List based on selected Plan
  const { data: categoryList, triggerRefetch: refetchCategoryList } =
    useGeneralGETFetch({
      endpointURL: category.listGeneral,
      skipFlag: !isModalOpen,
      requestBody: {
        ...(costCalculatorData.planId && { planId: costCalculatorData.planId })
      },
      errorCallBack: (error) =>
        toast.error(error?.message || 'Something went wrong')
    })

  // Fetch Discount Percentage based on selected Plan and Category
  useGeneralGETFetch({
    endpointURL: plan_benefit.detail,
    skipFlag:
      !isModalOpen ||
      !costCalculatorData.planId ||
      !costCalculatorData.categoryId,
    requestBody: {
      planId: costCalculatorData.planId,
      categoryId: costCalculatorData.categoryId
    },
    refetchFlags: [costCalculatorData.categoryId],
    successCallBack: (res) =>
      setDiscountPercentage(res?.data?.discountPercentage || 0),
    errorCallBack: () => setDiscountPercentage(0)
  })

  const handleValueChange = (key, value) => {
    setCostCalculatorData((prev) => ({
      ...prev,
      [key]: value
    }))

    if (key === 'planId') {
      refetchCategoryList()
      setCostCalculatorData((prev) => ({
        ...prev,
        categoryId: '',
        estimatedBill: ''
      }))
    }
  }

  const formFields = [
    {
      type: 'select',
      label: 'Plan',
      placeholder: 'Choose Plan',
      key: 'planId',
      options:
        planList?.data
          ?.map((plan) => ({
            label: plan.name,
            value: plan._id
          }))
          .reverse() || []
    },
    {
      type: 'select',
      label: 'Category',
      placeholder: 'Choose Category',
      key: 'categoryId',
      options:
        categoryList?.data?.map((category) => ({
          label: category.name,
          value: category._id
        })) || []
    },
    {
      type: 'number',
      label: `Estimated bill (${DEFAULT_CURRENCY})`,
      placeholder: 'Enter Estimated Bill',
      key: 'estimatedBill'
    }
  ]

  const estimatedBill = costCalculatorData.estimatedBill || 0
  const youWillSave = ((discountPercentage / 100) * estimatedBill).toFixed(2)
  const youPay = (estimatedBill - youWillSave).toFixed(2)

  const summary = [
    {
      label: 'Discount Rate',
      value: `${discountPercentage || 0}`,
      suffix: '%'
    },
    {
      label: 'You will save',
      value: youWillSave,
      prefix: `${DEFAULT_CURRENCY} `
    },
    {
      label: 'You Pay',
      value: youPay,
      prefix: `${DEFAULT_CURRENCY} `
    }
  ]

  return (
    <>
      <MainButton
        variant='secondary'
        onClick={() => setModalOpen(true)}
        className={buttonClassName}
      >
        {buttonText}
      </MainButton>

      <Dialog open={isModalOpen} onOpenChange={() => setModalOpen(false)}>
        <Dialog.Content className='flex flex-col gap-5 xl:min-w-[610px]'>
          <Dialog.Header>
            <Dialog.Title>Cost Calculator</Dialog.Title>
          </Dialog.Header>

          <div className='grid grid-cols-1 gap-3 lg:grid-cols-2 xl:grid-cols-3'>
            {formFields.map((field) => (
              <div key={field.key} className='flex flex-col gap-2'>
                <span className='font-cygre-medium text-sm leading-[1.2] text-[#888888]'>
                  {field.label}
                </span>
                {field.type === 'select' ? (
                  <Select
                    value={costCalculatorData[field.key]}
                    onValueChange={(value) =>
                      handleValueChange(field.key, value)
                    }
                  >
                    <Select.Trigger
                      className='w-full text-sm'
                      disabled={
                        field.key === 'categoryId' &&
                        (!field.options || field.options.length === 0)
                      }
                    >
                      <Select.Value placeholder={field.placeholder} />
                    </Select.Trigger>
                    <Select.Content>
                      <Select.Group>
                        {field.options.map((option) => (
                          <Select.Item
                            key={option.value}
                            value={option.value}
                            className={'text-sm'}
                          >
                            {option.label}
                          </Select.Item>
                        ))}
                      </Select.Group>
                    </Select.Content>
                  </Select>
                ) : (
                  <InputField
                    type={field.type}
                    placeholder={field.placeholder}
                    value={costCalculatorData[field.key]}
                    onChange={(e) =>
                      handleValueChange(field.key, e.target.value)
                    }
                    className='font-cygre-book h-10 rounded-[8px] border-white/10 bg-[#423D3C] py-3 !text-sm'
                  />
                )}
              </div>
            ))}
          </div>

          <div className='h-[2px] bg-gradient-to-r from-[#FFFFFF10] to-[#fff0]'></div>

          <div className='grid gap-5 sm:grid-cols-2 md:grid-cols-3'>
            {summary.map((field, index) => (
              <div key={index} className='flex flex-col gap-1'>
                <span className='font-cygre-medium text-sm leading-[1.2] text-[#BFBFBF]'>
                  {field.label}
                </span>
                <span className='font-cygre-semibold bg-gradient-to-b from-[#C664D5] to-[#6B4DB7] bg-clip-text text-2xl leading-[1.2] text-transparent'>
                  <CountUpNumber
                    value={field.value}
                    suffix={field.suffix}
                    prefix={field.prefix}
                  />
                </span>
              </div>
            ))}
          </div>

          <div className='h-[2px] bg-gradient-to-r from-[#FFFFFF10] to-[#fff0]'></div>

          <div className='font-cygre-book text-xs text-[#8A8A8A]'>
            For a dental clinic bill of {DEFAULT_CURRENCY} 200.00 on the Zenith
            plan, you will get {DEFAULT_CURRENCY} 80.00 off and pay{' '}
            {DEFAULT_CURRENCY} 120.00.
          </div>
        </Dialog.Content>
      </Dialog>
    </>
  )
}
