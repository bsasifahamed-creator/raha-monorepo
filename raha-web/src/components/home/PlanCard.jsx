import Image from 'next/image'

import MainButton from '../core/MainButton'
import ListSingleLine from '../core/ListSingleLine'
import { formatMonthlyPrice } from '@/utils/string-utils'
import BuyPlanModal from '../modals/buy-plan/BuyPlanModal'

export default function PlanCard({
  _id: planId,
  name,
  amount,
  image,
  benefits,
  note,
  badge,
  highlightLabel
}) {
  return (
    <div className='group relative flex h-full flex-col items-start rounded-3xl bg-[#222222] md:rounded-b-none'>
      {highlightLabel && (
        <div className='font-cygre-semibold absolute top-0 right-[30px] inline-flex h-[22px] items-center rounded-b-[8px] bg-[linear-gradient(to_bottom,#AF5BBC,#543B95)] p-2 text-xs text-white shadow-[0px_4px_4px_0px_#00000040]'>
          {highlightLabel}
        </div>
      )}
      {/* Header */}
      <div className='flex flex-col gap-0 px-3.5 pt-3.5 lg:px-6 lg:pt-6 xl:px-8 xl:pt-8'>
        <h1 className='font-cygre-semibold text-2xl leading-[1.2] text-white xl:text-3xl 2xl:text-[32px]'>
          {name}
        </h1>
        <h2 className='font-cygre-semibold bg-gradient-to-l from-[#C48B10] to-[#FFDD00] bg-clip-text text-base leading-[1.2] text-transparent xl:text-lg 2xl:text-xl'>
          {formatMonthlyPrice(amount)} + VAT
        </h2>
      </div>
      {/* Image */}
      <div className='w-full md:-mt-[19px] md:aspect-[18/13]'>
        <Image
          src={image}
          alt={`${name} Plan`}
          width={800}
          height={800}
          className='h-full w-full object-cover duration-300 group-hover:translate-y-2'
        />
      </div>
      {/* Body */}
      <div className='flex w-full grow flex-col gap-6 px-3.5 pt-3.5 pb-3.5 lg:px-6 lg:pb-6 xl:px-8 xl:pb-8'>
        <div className='flex flex-col gap-4'>
          <div className='flex min-h-[54.5px] flex-col gap-1'>
            {note && (
              <h3 className='font-cygre-medium text-base text-[#B26FFF]'>
                {note}
              </h3>
            )}
            {badge && (
              <div className='inline-flex w-fit items-center rounded-[6px] border border-dashed border-[#e99f008f] bg-[linear-gradient(270deg,rgba(255,215,0,0.18)_0%,rgba(196,139,16,0.29)_100%)] px-2 pt-[2.5px] pb-[2px] shadow-[2px_2px_7px_0px_#00000061]'>
                <span className='font-cygre-semibold text-sm text-[#FFDD00]'>
                  {badge}
                </span>
              </div>
            )}
          </div>
          <div className='flex flex-col items-start gap-1.5'>
            {benefits.map((benefit, index) => (
              <ListSingleLine key={index} text={benefit} />
            ))}
          </div>
        </div>

        {/* Buttons */}
        <div className='mt-auto'>
          <div className='flex flex-col gap-2'>
            <MainButton
              href={`/plans/${name?.toLowerCase()}`}
              variant='secondary'
            >
              More Info
            </MainButton>

            <BuyPlanModal buttonText='Buy Now' planId={planId} />
          </div>
        </div>
      </div>
    </div>
  )
}
