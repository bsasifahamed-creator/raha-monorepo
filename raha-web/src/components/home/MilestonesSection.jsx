import CountUpNumber from '../core/CountUpNumber'
import FadeUpSection from '../core/FadeUpAnimation'

import MilestoneCardIcon from '../icons/milestone-icons/Cards'
import MilestoneCitiesIcon from '../icons/milestone-icons/Cities'
import MilestoneBeneficiariesIcon from '../icons/milestone-icons/Beneficiaries'
import MilestonePartnerFacilitiesIcon from '../icons/milestone-icons/PartnerFacilities'

const milestones = [
  // { icon: MilestoneCardIcon, value: 125, label: 'Cards Issued', suffix: 'k+' },
  {
    icon: MilestoneBeneficiariesIcon,
    value: 17,
    label: 'Beneficiaries',
    suffix: 'k+'
  },
  {
    icon: MilestonePartnerFacilitiesIcon,
    value: 100,
    suffix: '+',
    label: 'Partner Facilities'
  },
  {
    icon: MilestoneCitiesIcon,
    value: 7,
    label: 'Emirates Covered',
  }
]

export default function MilestonesSection() {
  return (
    <div className="rounded-3xl bg-[linear-gradient(to_bottom,#ffffff00,#FFFFFF1a),url('/assets/images/milestone-section-bg-texture.webp')] bg-cover bg-center py-10 bg-blend-overlay md:py-16">
      <div className='container'>
        <div className='grid grid-cols-2 sm:grid-cols-3 gap-4'>
          {milestones.map(({ icon: Icon, value, label, suffix }, index) => (
            <div key={index}>
              <FadeUpSection className='h-full w-full'>
                <div className='group flex flex-col items-center gap-5'>
                  <Icon
                    width='100%'
                    height='100%'
                    className='w-16 text-[#717171] duration-300 group-hover:scale-110 group-hover:text-white/80 md:w-20'
                  />
                  <div className='flex flex-col items-center'>
                    <h2 className='font-cygre-semibold text-center text-2xl leading-[1.2] text-white lg:text-3xl xl:text-4xl 2xl:text-[40px]'>
                      <CountUpNumber value={value} suffix={suffix} />
                    </h2>
                    <h5 className='font-cygre-medium text-center text-sm leading-[1.2] text-[#808080] lg:text-base xl:text-lg 2xl:text-xl'>
                      {label}
                    </h5>
                  </div>
                </div>
              </FadeUpSection>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
