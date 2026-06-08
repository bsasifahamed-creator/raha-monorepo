export default function CTACard({ title, description, children }) {
  return (
    <div className='flex h-full flex-col items-start gap-6 md:gap-12 rounded-2xl bg-[#222222] p-4 md:p-6 xl:p-8'>
      <div className='flex flex-col gap-2 2xl:gap-4'>
        <h2 className='font-cygre-semibold text-lg sm:text-xl md:text-[22px] text-white 2xl:text-2xl leading-[1.2]'>
          {title}
        </h2>
        <p className='font-cygre-book text-sm sm:text-[15px] text-[#B3B3B3] 2xl:text-base leading-[1.2]'>
          {description}
        </p>
      </div>
      <div className='mt-auto'>{children}</div>
    </div>
  )
}
