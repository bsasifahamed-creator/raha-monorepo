'use client'

import React from 'react'
import { Table } from '../ui/table'
import { dateConvert } from '@/utils/date-utils'
import DynamicPlanCard from '../common/DynamicPlanCard'
import { DEFAULT_CURRENCY } from '@/constants/app-constants'

import { ReceiptIcon } from '../icons/Icons'

const AffiliateSalesTable = ({ sales }) => {
  const getInitials = (name) => {
    if (!name || typeof name !== 'string') return 'NA'

    return name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => word[0].toUpperCase())
      .join('')
      .substring(0, 2)
  }

  return (
    <Table>
      <Table.Header className={'h-12'}>
        <Table.Row>
          <Table.Head>Date</Table.Head>
          <Table.Head>Customer</Table.Head>
          <Table.Head>Plan</Table.Head>
          <Table.Head>Amount</Table.Head>
          <Table.Head>Commission</Table.Head>
          <Table.Head>Status</Table.Head>
        </Table.Row>
      </Table.Header>

      <Table.Body>
        {sales.map((sale) => (
          <Table.Row key={sale?._id} className='hover:bg-white/5'>
            <Table.Cell className={'font-cygre-medium text-sm'}>
              {dateConvert(sale.createdAt, 'MMM DD, YYYY')}
            </Table.Cell>
            <Table.Cell className='font-medium'>
              <div className='flex gap-3'>
                <div className='flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#6E6E6E] bg-[#5E5E5E] text-[#FFFFFF]/38'>
                  {getInitials(sale.customer?.fullName)}
                </div>
                <div className='max-w-[180px]'>
                  <div
                    className='font-cygre-medium truncate text-sm'
                    title={sale.customer?.fullName}
                  >
                    {sale.customer?.fullName}
                  </div>
                  <div className='font-cygre-book text-sm text-[#CECECE]'>
                    {sale.customer?.email}
                  </div>
                </div>
              </div>
            </Table.Cell>
            <Table.Cell>
              <div className='flex items-center gap-1.5'>
                <div className='h-11 w-[70px] rounded'>
                  <DynamicPlanCard cardBgSrc={sale.customer?.activePlan?.cardImageUrl} />
                </div>
                <div className='font-cygre-semibold text-[16px]'>
                  {sale.planName}
                </div>
              </div>
            </Table.Cell>
            <Table.Cell className={'font-cygre-medium text-sm'}>
              {DEFAULT_CURRENCY} {sale.totalPaid}
            </Table.Cell>
            <Table.Cell className={'font-cygre-medium text-sm'}>
              {DEFAULT_CURRENCY} {sale.affiliateRevenue}
            </Table.Cell>
            <Table.Cell>
              <div className='font-cygre-medium inline rounded-full border border-[#e9d7fe] bg-[#f9f5ff] px-2.5 py-1 text-xs text-[#6941c6]'>
                {sale.paymentStatus}
              </div>
            </Table.Cell>
            <Table.Cell>
              <div className='flex justify-center gap-3'>
                <ReceiptIcon className='cursor-pointer' title='Receipt' />
              </div>
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table>
  )
}

export default AffiliateSalesTable
