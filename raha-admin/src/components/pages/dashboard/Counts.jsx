import CountCard from './CountCard'
import dashboard from '@/api/dashboard'
import { useProfileGETFetch } from '@/hooks/useFetch'

import {
  Affiliat,
  Building,
  Calendar,
  People,
  ProfileCircle,
  Sale
} from '@/components/Icons'

export default function Counts() {
  const [isLoading, countData] = useProfileGETFetch({
    endpointURL: dashboard.stats
  })

  const {
    totalUsers,
    totalPartners,
    totalAffiliates,
    visitsThisMonth,
    salesThisMonth,
    totalSales
  } = countData?.data || {}

  const countCards = [
    {
      title: 'Total Users',
      subtitle: 'Registered users on the platform',
      count: totalUsers,
      icon: () => (
        <People height={32} width={32} className={'text-[#1C75BC]'} />
      ),
      countColor: 'text-[#1C75BC]',
      borderColor: '#1C75BC61',
      bgColor: 'bg-[#1C75BC1A]'
    },
    {
      title: 'Total Partners',
      subtitle: 'Active business partners connected',
      count: totalPartners,
      icon: () => (
        <ProfileCircle height={32} width={32} className={'text-[#F5A623]'} />
      ),
      countColor: 'text-[#F5A623]',
      borderColor: '#F5A62361',
      bgColor: 'bg-[#F5A6231A]'
    },
    {
      title: 'Total Affiliates',
      subtitle: 'Affiliates promoting your services',
      count: totalAffiliates,
      icon: () => (
        <Affiliat height={32} width={32} className={'text-[#28A745]'} />
      ),
      countColor: 'text-[#28A745]',
      borderColor: '#28A74561',
      bgColor: 'bg-[#28A7451A]'
    },
    {
      title: 'Visits This Month',
      subtitle: 'Number of user visits recorded this month',
      count: visitsThisMonth,
      icon: () => (
        <Building height={32} width={32} className={'text-[#FF4C61]'} />
      ),
      countColor: 'text-[#FF4C61]',
      borderColor: '#FF4C6161',
      bgColor: 'bg-[#FF4C611A]'
    },
    {
      title: 'Sales This Month',
      subtitle: 'Sales generated in the current month',
      count: salesThisMonth,
      icon: () => (
        <Calendar height={32} width={32} className={'text-[#4CB4FF]'} />
      ),
      countColor: 'text-[#4CB4FF]',
      borderColor: '#4CB4FF61',
      bgColor: 'bg-[#4CB4FF1A]'
    },
    {
      title: 'Total Sales',
      subtitle: 'Overall sales recorded to date',
      count: totalSales,
      icon: () => <Sale height={32} width={32} className={'text-[#7B61FF]'} />,
      countColor: 'text-[#7B61FF]',
      borderColor: '#7B61FF61',
      bgColor: 'bg-[#7B61FF1A]'
    }
  ]
  return (
    <div className='grid gap-2 sm:grid-cols-2 md:grid-cols-3'>
      {countCards?.map((eachCard, index) => (
        <CountCard
          isCardsLoading={isLoading}
          cardIcon={eachCard.icon}
          key={index}
          description={eachCard.subtitle}
          title={eachCard.title}
          count={eachCard.count}
          countColor={eachCard.countColor}
          borderColor={eachCard.borderColor}
          bgColor={eachCard.bgColor}
        />
      ))}
    </div>
  )
}
