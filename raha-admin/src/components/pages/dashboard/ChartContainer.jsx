import SkeletonLoader from '@/components/loaders/SkeletonLoader'

const ChartContainer = ({
  title,
  children,
  className,
  filterClassName,
  subTitle = 'Statistics',
  Filter = null,
  isLoading = false
}) => {
  return (
    <div
      className={`relative rounded-lg border border-[#F0F0F0] bg-white p-6 ${className}`}
    >
      <div className='flex flex-wrap items-center justify-between gap-4 border-b border-b-[#F0F0F0] pb-4'>
        <div className='flex flex-col'>
          <span className='text-xs text-[#666F8D]'>{subTitle}</span>
          <span className='text-lg font-semibold text-[#19213D]'>{title}</span>
        </div>
        {Filter && <div className={filterClassName}>{Filter}</div>}
      </div>
      <div className='relative'>
        {children}
        {isLoading && (
          <SkeletonLoader className='absolute top-0 h-full w-full rounded-md' />
        )}
      </div>
    </div>
  )
}

export default ChartContainer
