import { cn } from '@/utils/class-utils'

const SkeletonLoader = ({ className }) => {
  return (
    <div className={cn('bg-white ', className)}>
      <div
        className={cn('bg-slate-200 animate-pulse rounded-xl w-full h-full')}
      />
    </div>
  )
}

export default SkeletonLoader
