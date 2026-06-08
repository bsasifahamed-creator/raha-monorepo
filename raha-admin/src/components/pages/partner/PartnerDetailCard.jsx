import React from 'react'
import InfoField from '@/components/infoField/InfoField'
import DescriptionField from '@/components/infoField/DescriptionField'
import ImageWithFallback from '@/components/image/ImageWithFallback'
import { formatDate } from '@/utils/dateUtils'
import StatusBadge from '@/components/badge/StatusBadge'
import PlanBadge from '@/components/badge/PlanBadge'
import Link from 'next/link'

const PartnerDetailCard = ({ data }) => {
  const {
    refNo,
    name,
    categories,
    location,
    phoneNumber,
    contactName,
    email,
    address,
    image,
    plans,
    active,
    description,
    createdAt
  } = data

  const [longitude, latitude] = location?.coordinates || []

  const infoItems = [
    { label: 'Partner ID', value: refNo },
    { label: 'Joined On', value: formatDate(createdAt) },
    { label: 'Contact Person', value: contactName },
    { label: 'Phone', value: phoneNumber },
    { label: 'Email', value: email },
    {
      label: 'Location',
      value: (
        <Link
          className={'text-primary'}
          target='_blank'
          text='Map'
          href={`https://www.google.com/maps?q=${latitude},${longitude}`}
        >
          Navigate
        </Link>
      )
    }
  ]

  return (
    <div className='flex w-full flex-col gap-4 rounded-xl bg-white p-4'>
      <div className='flex w-full items-center justify-between'>
        <div className='flex items-center gap-3'>
          <ImageWithFallback
            src={image}
            height={116}
            width={116}
            alt={'image'}
            className='h-[116px] w-[116px] rounded-[18px] object-cover'
          />

          <div>
            <p className='text-[24px] font-medium text-[#5500BD]'>{name}</p>
            <p className='bg-gradient-to-r from-[#AF5BBC] to-[#543B95] bg-clip-text text-[14px] text-transparent'>
              {address}
            </p>
            <div className='mt-4 flex gap-[6px]'>
              {plans.map((plan) => {
                return <PlanBadge key={plan._id} plan={plan.name} />
              })}
            </div>
          </div>
        </div>

        <StatusBadge status={active ? 'Active' : 'Inactive'} />
      </div>

      <div className='grid w-full grid-cols-2 gap-4 rounded-[12px] border-[1px] border-[#EBEBEB] bg-[#F5F5F5] p-3 md:grid-cols-3'>
        {infoItems.map((item, index) => (
          <InfoField
            key={index}
            label={item.label}
            value={item.value}
            showIcons={item.showIcons}
          />
        ))}
        <div className='col-span-2 md:col-span-3'>
          <div className='flex w-full flex-col rounded-lg border border-[#F0F2F5] bg-white p-2.5 shadow-[0px_1px_3px_0px_rgba(25,33,61,0.1)]'>
            <span className='text-primary_text text-[14px] font-semibold'>
              Categories
            </span>
            {categories.map((data, id) => (
              <div key={id} className='w-fit rounded-md bg-[#F2F1F4] p-1'>
                <p className='text-primary_text text-[14px] font-normal'>
                  {data.name}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className='col-span-2 md:col-span-3'>
          <DescriptionField label='Description' value={description} />
        </div>
      </div>
    </div>
  )
}

export default PartnerDetailCard
