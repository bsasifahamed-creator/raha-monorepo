'use client'

import { Fragment } from 'react'
import MainButton from '../core/MainButton'
import { Dialog } from '@/components/ui/dialog'
import { dateConvert } from '@/utils/date-utils'
import { PaymentSuccessIcon } from '../icons/Icons'

export default function PaymentSuccessModal({
  open,
  onClose,
  orderDetails,
  isAffiliate = false
}) {
  const { orderId, paidAt, plan, fullName } = orderDetails

  const details = [
    { label: 'Order ID', value: orderId },
    {
      label: 'Paid at',
      value: dateConvert(paidAt, 'DD/MM/YYYY, hh:mm:ss A')
    },
    { label: 'Billing', value: `${plan.name} - Yearly` }
  ]

  const greetingText = isAffiliate
    ? `Card successfully issued for ${fullName}`
    : `Welcome, ${fullName}!`

  const descriptionText = isAffiliate ? (
    <>
      <span>
        The {plan.name} digital card is now active for {fullName}.
      </span>
      <span>
        We've sent the card to the customer via WhatsApp and email with a QR
        code.
      </span>
    </>
  ) : (
    <>
      <span>Your {plan.name} digital card is now active.</span>
      <span>We've also sent it to your WhatsApp and email with a QR code.</span>
    </>
  )

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <Dialog.Content className='flex w-[610px] flex-col gap-5 bg-[linear-gradient(180deg,rgba(145,255,0,0.16)_0%,rgba(255,255,255,0)_47.22%),linear-gradient(180deg,rgba(250,250,250,0.012)_0%,rgba(255,255,255,0.022)_100%)]'>
        <div className='flex flex-col items-center gap-5'>
          <PaymentSuccessIcon />

          <div className='flex flex-col items-center'>
            <Dialog.Title
              className={'font-cygre-medium text-[32px] text-white'}
            >
              Payment Successful
            </Dialog.Title>
            <div className='font-cygre-medium text-center text-xl text-white'>
              {greetingText}
            </div>
          </div>
        </div>

        <div className='font-cygre-book mb-4 flex flex-col items-center text-sm text-white/60'>
          {descriptionText}
        </div>

        <div className='flex flex-col gap-1.5'>
          {details.map((item, index) => (
            <Fragment key={index}>
              <div key={index} className='flex items-center justify-between'>
                <div className='font-cygre-medium text-sm text-[#888888]'>
                  {item.label}
                </div>
                <div className='font-cygre-medium text-[16px] text-white'>
                  {item.value}
                </div>
              </div>

              {index !== details.length - 1 && (
                <div className='h-[2px] bg-gradient-to-r from-[#FFFFFF10] to-[#fff0]'></div>
              )}
            </Fragment>
          ))}
        </div>

        <div className='mt-2 flex justify-between'>
          <MainButton
            variant='secondary'
            className='h-12 bg-transparent !text-white/40 drop-shadow-[4px_4px_8px_rgba(0,0,0,0.1)] backdrop-blur-sm'
          >
            Download Card
          </MainButton>

          <MainButton className='h-12' onClick={onClose}>
            {isAffiliate ? 'Manage Card' : 'Manage My Card'}
          </MainButton>
        </div>
      </Dialog.Content>
    </Dialog>
  )
}
