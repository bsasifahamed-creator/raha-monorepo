'use client'
import DashboardHeaderSection from '@/components/core/DashboardHeaderSection'
import AffiliateDashboardTabs from '@/components/affiliate-dashboard/AffiliateDashboardTabs'
import { useSelector } from 'react-redux'
export default function AffiliateHeaderSection() {
    const { user } = useSelector((state) => state?.user)
  return (
    <DashboardHeaderSection
      //   title='Affiliate Dashboard'
      //   description='Track sales, renewals and share plan details.'
      title={`Welcome back${user?.name ? `, ${user?.name}!` : ''}`}
      description='Track sales, renewals and share plan details.'
    >
      <AffiliateDashboardTabs />
    </DashboardHeaderSection>
  )
}
