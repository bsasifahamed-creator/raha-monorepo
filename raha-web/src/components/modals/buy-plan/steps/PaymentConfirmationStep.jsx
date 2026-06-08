import Image from 'next/image'

import { useState } from 'react'
import { usePlans } from '@/hooks/usePlans'
import { Select } from '@/components/ui/select'
import MainButton from '@/components/core/MainButton'
import { PlanUpgradeHighlight } from '@/components/core/PlanUpgradeHighlight'
import {
  DEFAULT_COUNTRY_CODE,
  DEFAULT_CURRENCY,
  VAT_PERCENTAGE
} from '@/constants/app-constants'

export default function PaymentConfirmationStep({
  memberDetails,
  isMember,
  selectedPlan,
  handlePlanChange,
  totalPayable,
  planData
}) {
  const { plans } = usePlans()
  const [isUpgrading, setIsUpgrading] = useState(false)

  const isTopTier = planData?.tier === 3
  const nextTier = planData?.tier === 1 ? 2 : 3
  const upgradePlan = plans?.find((plan) => plan.tier === nextTier)
  const vatAmount = (upgradePlan?.amount * VAT_PERCENTAGE) / 100
  const remainingAmount = (
    upgradePlan?.amount +
    vatAmount -
    totalPayable
  ).toFixed(2)

  const handlePayMoreClick = () => {
    setIsUpgrading(true)
    handlePlanChange(nextTier)
  }

  const fields = [
    {
      label: 'Full Name',
      key: 'fullName',
      type: 'text',
      placeholder: 'Enter Full Name'
    },
    {
      label: 'WhatsApp Number',
      key: 'phoneNumber',
      type: 'number',
      placeholder: 'Enter WhatsApp Number'
    },
    {
      label: 'Email Address',
      key: 'email',
      type: 'email',
      placeholder: 'Enter Email ID'
    }
  ]

  return (
    <div className='flex flex-col gap-5'>
      <div className='grid gap-3 sm:grid-cols-2 md:grid-cols-3'>
        {fields.map((field) => (
          <div key={field.key} className='flex flex-col gap-1'>
            <span className='font-cygre-medium text-sm leading-[1.2] text-[#888888]'>
              {field.label}
            </span>
            <span className='font-cygre-medium text-[16px] leading-[1.2] text-white'>
              {field.key === 'phoneNumber' && `${DEFAULT_COUNTRY_CODE} `}
              {memberDetails[field.key]}
            </span>
          </div>
        ))}
      </div>

      <div className='mb-5 rounded-[12px] border border-white/20 bg-white/11'>
        <div className='grid sm:grid-cols-2'>
          <div className='flex flex-col justify-between gap-5 px-6 py-4'>
            {isMember && !isUpgrading ? (
              <MainButton className="pointer-events-none h-12 w-fit bg-[url('/assets/images/btn-noise.png'),linear-gradient(to_left,#FFDD00,#C48B10)] !text-[#322C0A]">
                {planData?.name}
              </MainButton>
            ) : (
              <Select value={selectedPlan} onValueChange={handlePlanChange}>
                <Select.Trigger
                  iconClassName='text-black'
                  className="h-12 bg-[url('/assets/images/btn-noise.png'),linear-gradient(to_left,#FFDD00,#C48B10)] px-6 !text-[#322C0A]"
                >
                  <Select.Value placeholder='Select Plan' />
                </Select.Trigger>
                <Select.Content>
                  <Select.Group>
                    {[
                      { label: 'Core', tier: 1 },
                      { label: 'Pulse', tier: 2 },
                      { label: 'Zenith', tier: 3 }
                    ].map((eachPlan, index) => (
                      <Select.Item
                        key={index}
                        value={eachPlan.tier}
                        className='text-sm lg:text-base'
                      >
                        {eachPlan.label}
                      </Select.Item>
                    ))}
                  </Select.Group>
                </Select.Content>
              </Select>
            )}

            <div className='flex flex-col gap-6'>
              <div className='flex flex-col'>
                <div className='font-cygre-medium text-white/59'>
                  Total Payable
                </div>
                <div className='font-cygre-semibold bg-gradient-to-r from-[#FFDD00] to-[#C48B10] bg-clip-text text-xl text-transparent sm:text-2xl lg:text-[28px]'>
                  {`${DEFAULT_CURRENCY} ${totalPayable}`}{' '}
                  <span className='ml-1 text-sm'>/ year</span>
                </div>
              </div>

              {isMember && (
                <PlanUpgradeHighlight
                  isTopTier={isTopTier}
                  upgradePlan={upgradePlan}
                  remainingAmount={remainingAmount}
                  onPayMoreClick={handlePayMoreClick}
                  className='text-xs'
                />
              )}
            </div>
          </div>

          <div className='flex items-end'>
            <Image
              src={`/assets/images/${planData?.name?.toLowerCase()}-modal.webp`}
              alt='Zenith'
              width={800}
              height={800}
              className='w-full'
            />
          </div>
        </div>
      </div>
    </div>
  )
}
