import { cn } from '@/utils/class-utils'
import Image from 'next/image'

const NoDataWrapper = ({
  isEmpty = false,
  children,
  message = 'No items added yet — start by adding one.',
  image = '/images/fallback/no-data-found.svg',
  messageClassName,
  imageClassName,
  imageProps
}) => {
  return isEmpty ? (
    <div className='flex grow flex-col items-center justify-center gap-4.5 py-6'>
      <Image
        height={344}
        width={344}
        alt='no-data-found'
        src={image}
        className={cn('h-auto w-[344px]', imageClassName)}
        {...imageProps}
      />
      <div
        className={cn(
          'text-primary_text w-[400px] text-center text-base font-medium',
          messageClassName
        )}
      >
        {message}
      </div>
    </div>
  ) : (
    children
  )
}

export default NoDataWrapper
