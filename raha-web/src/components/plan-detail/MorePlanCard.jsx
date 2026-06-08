import Image from 'next/image'
import MainButton from '../core/MainButton'
import ListSingleLine from '../core/ListSingleLine'
import { formatMonthlyPrice } from '@/utils/string-utils'

export default function MorePlansCard({
  name,
  amount,
  features = ['Dental Benefits', 'Optical Benefits', 'Screening'],
  imageSrc
}) {
  return (
    <div className='group relative h-full overflow-hidden rounded-2xl bg-[#222222] md:rounded-3xl'>
      <Image
        src={imageSrc}
        alt={`${name} Plan`}
        width={800}
        height={800}
        className='pointer-events-none absolute top-9 right-0 h-auto w-8/12 duration-300 select-none group-hover:translate-y-2'
      />

      <div className='relative z-10 flex h-full w-full flex-col gap-18 p-4 md:p-8 lg:gap-32'>
        {/* Plan Name & Amount */}
        <div className='flex flex-col gap-0.5'>
          <h1 className='font-cygre-semibold text-[22px] leading-[1.2] text-white lg:text-2xl xl:text-3xl 2xl:text-[32px]'>
            {name}
          </h1>
          <p className='font-cygre-medium lg:text-md text-gold-gradient text-sm xl:text-lg 2xl:text-xl'>
            {formatMonthlyPrice(amount)} + VAT
          </p>
        </div>

        {/* Features & Button */}
        <div className='flex h-full flex-col gap-8'>
          <div className='flex flex-col gap-2'>
            {features?.map((feature, i) => (
              <ListSingleLine key={i} text={feature} />
            ))}
          </div>

          <MainButton
            variant='secondary'
            className='mt-auto w-full'
            href={`/plans/${name?.toLowerCase()}`}
          >
            More Info
          </MainButton>
        </div>
      </div>
    </div>
  )
}
