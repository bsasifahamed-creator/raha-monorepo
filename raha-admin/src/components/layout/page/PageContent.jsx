import { cn } from '@/utils/class-utils'

const PageContent = ({ children, className }) => {
  return (
    <div
      className={cn(
        'flex h-full grow flex-col gap-6 overflow-x-auto p-6',
        className
      )}
    >
      {children}
    </div>
  )
}

export default PageContent
