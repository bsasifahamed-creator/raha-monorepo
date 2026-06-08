import { formatDate } from '@/utils/dateUtils'
import PlanBadge from '@/components/badge/PlanBadge'
import InfoField from '@/components/infoField/InfoField'
import { DEFAULT_COUNTRY_CODE } from '@/constants/app/constants'
import ImageWithFallback from '@/components/image/ImageWithFallback'

const ProfileDetailCard = ({ data }) => {
  const {
    refNo,
    phoneNumber,
    fullName,
    email,
    emiratesId,
    dateOfBirth,
    activePlan,
    createdAt,
    image
  } = data

  const infoItems = [
    { label: 'Customer ID', value: refNo },
    {
      label: 'WhatsApp Number',
      value: `${DEFAULT_COUNTRY_CODE} ${phoneNumber}`
    },
    { label: 'Joined On', value: formatDate(createdAt) },
    { label: 'Date of Birth', value: formatDate(dateOfBirth) },
    { label: 'Emirates ID', value: emiratesId }
    // { label: 'Submitted Docs', showIcons: true },
  ]

  return (
    <div className='flex flex-col gap-4 rounded-3xl bg-white p-4 shadow-[0px_2px_14px_rgba(0,0,0,0.1)]'>
      <div className='flex items-center justify-between'>
        <div className='flex items-center gap-4'>
          <ImageWithFallback
            src={image}
            isUserFallback
            width={116}
            height={116}
            alt='User'
            className='h-[116px] w-[116px] rounded-[18px] object-cover shadow-md'
          />

          <div>
            <p className='text-primary text-2xl font-medium'>{fullName}</p>
            <p className='bg-gradient-to-r from-[#AF5BBC] to-[#543B95] bg-clip-text text-[14px] text-transparent'>
              {email}
            </p>
          </div>
        </div>

        <PlanBadge plan={activePlan?.name} />
      </div>

      <div className='grid w-full grid-cols-2 gap-4 rounded-xl border border-[#EBEBEB] bg-[#F5F5F5] p-3 md:grid-cols-3'>
        {infoItems.map((item, index) => (
          <InfoField
            key={index}
            label={item.label}
            value={item.value}
            showIcons={item.showIcons}
          />
        ))}
      </div>
    </div>
  )
}

export default ProfileDetailCard
