'use client'

import Link from 'next/link'
import { useSelector } from 'react-redux'
import DashboardTabButton from '../core/DashboardTabButton'
import DashboardHeaderSection from '../core/DashboardHeaderSection'

export default function MemberHeaderSection() {
  const { user } = useSelector((state) => state?.user)

  const tabs = [
    { href: '#overview', label: 'Overview' },
    { href: '#partners', label: 'Partners' },
    { href: '#benefits', label: 'Benefits' }
  ]

  return (
    <DashboardHeaderSection
      title={`Welcome back${user?.fullName ? `, ${user?.fullName}!` : ''}`}
      description='Manage your card, explore partners, and calculate your savings.'
    >
      {tabs.map(({ href, label, className }, index) => (
        <Link key={index} href={href}>
          <DashboardTabButton className={className}>{label}</DashboardTabButton>
        </Link>
      ))}
    </DashboardHeaderSection>
  )
}
