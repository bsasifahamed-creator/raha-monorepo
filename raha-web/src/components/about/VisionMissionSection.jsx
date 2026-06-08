import Image from 'next/image'

const visionMissionData = [
  {
    title: 'Vision',
    description:
      'To become the UAE’s most trusted lifestyle wallet, empowering people to live better, spend smarter, and enjoy more.',
    icon: '/assets/icons/vision-icon.svg'
  },
  {
    title: 'Mission',
    description:
      'To build a smart, digital-first platform that connects members with curated lifestyle experiences, exclusive savings, and trusted service providers across wellness, dining, beauty.',
    icon: '/assets/icons/mission-icon.svg'
  }
]

export default function VisionMissionSection() {
  return (
    <section>
      <div className='container'>
        <div className='grid grid-cols-1 gap-4 sm:grid-cols-2'>
          {visionMissionData.map(({ title, description, icon }) => (
            <div
              key={title}
              className='group flex h-full flex-col items-start gap-2 rounded-2xl border border-white/15 bg-linear-to-b from-white/0 to-white/10 p-4 xl:p-6'
            >
              <div className='w-full flex items-center gap-2 sm:flex-col sm:items-start justify-between'>
                <Image
                  src={icon}
                  alt={title.toLowerCase()}
                  width={100}
                  height={100}
                  className='order-1 h-auto w-10 duration-300 group-hover:translate-y-2 sm:order-none sm:w-14'
                />
                <h1 className='font-cygre-medium text-2xl leading-[1.2] text-white lg:text-3xl xl:text-4xl'>
                  {title}
                </h1>
              </div>
              <p className='font-cygre-medium text-sm text-white/70 xl:text-base'>
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
