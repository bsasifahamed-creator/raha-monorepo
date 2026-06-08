import Image from 'next/image'
import { twMerge } from 'tailwind-merge'

export default function ListSingleLine({
  text,
  icon = '/assets/icons/plan-benefits-listing-icon.svg',
  className = '',
  containerClass = 'flex items-start gap-1 group/list'
}) {
  return (
    <div className={containerClass}>
      {icon && (
        <Image
          src={icon}
          alt="Benefit Icon"
          width={32}
          height={32}
          className="w-5"
        />
      )}
      <p
        className={twMerge(
          'font-cygre-medium text-base text-white leading-[1.2] group-hover/list:translate-x-2 duration-300',
          className
        )}
      >
        {text}
      </p>
    </div>
  )
}
