import Image from 'next/image'

export default function PartnersPlanDiscountCard({
  image,
  title,
  partnerName,
  category = [],
  notAvailable = false
}) {
  return (
    <div className='group relative flex flex-col overflow-hidden rounded-2xl bg-[#222222] p-2 md:rounded-3xl'>
      {notAvailable && (
        <div className='absolute inset-0 z-1 flex h-full w-full items-center justify-center bg-[#ffffff04] shadow-[inset_20px_34px_80px_rgba(0,0,0,0.4)] backdrop-blur-[8.5px]'>
          <span className='font-cygre-semibold rounded-full border border-dashed border-white/35 bg-white/10 px-4 pt-1.5 pb-1 text-[18px] text-white'>
            Not Available
          </span>
        </div>
      )}
      {/* Top Section */}
      <div className='flex flex-col gap-4 rounded-[12px] bg-linear-to-b from-black to-[#222222] p-2 md:rounded-[20px] lg:gap-5 lg:p-4'>
        <div className='aspect-[103/65] h-fit w-full overflow-hidden duration-300 group-hover:translate-y-[8px]'>
          <Image
            src={image}
            width={1000}
            height={1000}
            alt={title}
            className='h-full w-full object-contain'
          />
        </div>

        <div className='flex flex-col'>
          <h2 className='font-cygre-semibold text-xl text-white md:text-2xl lg:text-3xl 2xl:text-[32px]'>
            {title}
          </h2>
          <p className='font-cygre-book text-xs text-white/70 lg:text-sm 2xl:text-base'>
            {partnerName} Benefits
          </p>
        </div>
      </div>

      {/* Bottom Section */}
      <div className='flex flex-col gap-4 p-2 lg:gap-6 lg:p-4'>
        <div className='h-[1px] w-full border border-b border-dashed border-[#8E8E8E]'></div>

        {category.map((item, index) => (
          <div key={index} className='flex flex-col'>
            <h3 className='font-cygre-semibold text-base text-white md:text-lg 2xl:text-xl'>
              {item.name}
            </h3>

            {item.discountPercentage > 0 && (
              <p className='font-cygre-medium text-xs text-white/70 md:text-sm lg:text-base 2xl:text-[18px]'>
                Up to{' '}
                <span className='text-[#95E243]'>
                  {item.discountPercentage}%
                </span>{' '}
                discount
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
