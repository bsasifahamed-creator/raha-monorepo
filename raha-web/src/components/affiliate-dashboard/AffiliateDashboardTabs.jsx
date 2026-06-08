'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import DashboardTabButton from '../core/DashboardTabButton'

const AffiliateDashboardTabs = () => {
  const pathname = usePathname()
  const activeTab = pathname?.endsWith('sales') ? 'Sales' : 'Dashboard'

  return (
    <div className='flex items-center gap-2'>
      <Link href='/dashboard/affiliate'>
        <DashboardTabButton isActive={activeTab === 'Dashboard'}>
          Dashboard
        </DashboardTabButton>
      </Link>
      <Link href='/dashboard/affiliate/sales'>
        <DashboardTabButton isActive={activeTab === 'Sales'}>
          Sales
        </DashboardTabButton>
      </Link>
    </div>
  )
}

export default AffiliateDashboardTabs
