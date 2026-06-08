import Image from 'next/image'
import { twMerge } from 'tailwind-merge'

export default function ListTwoLine({
  title,
  description,
  icon = '/assets/icons/listing-icon.svg',
  className = '',
  ...props
}) {
  return (
    <div
      className={twMerge('group flex items-start gap-3', className)}
      {...props}
    >
      <Image
        src={icon}
        alt={title || 'Feature Icon'}
        width={32}
        height={32}
        className='w-[32px]'
      />
      <div className='flex flex-col duration-300 group-hover:translate-x-2'>
        <h2 className='font-cygre-semibold text-lg text-white sm:text-[18px] md:text-xl xl:text-[22px] 2xl:text-2xl'>
          {title}
        </h2>
        {description && (
          <p className='font-cygre-book text-[#9A9A9A]'>
            {description}
          </p>
        )}
      </div>
    </div>
  )
}
