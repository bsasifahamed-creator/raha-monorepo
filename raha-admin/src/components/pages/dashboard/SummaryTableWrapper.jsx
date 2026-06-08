import { cn } from '@/utils/class-utils'

export default ({ title, children, wrapperClassName }) => {
  return (
    <div
      className={cn(
        'flex flex-col gap-2 odd:last:col-span-full',
        wrapperClassName
      )}
    >
      <h3 className='text-primary_text text-lg font-semibold'>{title}</h3>
      {children}
    </div>
  )
}
