import React from 'react'
import TopAffiliatesTable from './TopAffiliatesTable'
import RecentPurchaseTable from './RecentPurchaseTable'

export default function SummaryTable() {
  return (
    <div className='grid grid-cols-1 gap-2 rounded-2xl border border-[#F0F2F5] bg-white p-6 lg:grid-cols-2'>
      <TopAffiliatesTable />
      <RecentPurchaseTable />
    </div>
  )
}
