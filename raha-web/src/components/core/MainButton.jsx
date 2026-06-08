import Link from 'next/link'
import { twMerge } from 'tailwind-merge'
import ButtonLoader from '../loaders/ButtonLoader'

export default function MainButton({
  children,
  href,
  className = '',
  type = 'button',
  onClick,
  disabled = false,
  isLoading = false,
  Icon,
  iconPosition = 'left',
  variant = 'primary',
  ...props
}) {
  const baseStyles =
    'relative inline-flex items-center justify-center gap-2 rounded-[8px] px-6 py-4 font-cygre-semibold text-sm md:text-base lg:text-lg xl:text-[19px] 2xl:text-xl text-nowrap leading-none text-center transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer'

  const variants = {
    primary:
      'bg-[linear-gradient(to_left,#AF5BBC,#543B95)] bg-cover bg-center bg-blend-soft-light border border-white/40 text-white hover:opacity-80',
    secondary:
      'bg-[#FFFFFF12] border border-white/20 text-white/80 hover:bg-[#ffffff33] shadow-[4px_4px_8px_rgba(0,0,0,0.1)]'
  }

  const combinedClassName = twMerge(baseStyles, variants[variant], className)

  const iconElement = Icon ? <Icon className='w-4 sm:w-5 md:w-6 h-auto' /> : null

  const content = (
    <>
      {iconElement && iconPosition === 'left' && iconElement}
      {children && <span>{children}</span>}
      {iconElement && iconPosition === 'right' && iconElement}
    </>
  )

  const innerContent = (
    <>
      {/* Keep the content visible (for layout) but hidden when loading */}
      <span
        className={isLoading ? 'invisible' : 'visible flex items-center gap-2'}
      >
        {content}
      </span>

      {/* Overlay the loader in the same space */}
      {isLoading && (
        <span className='absolute inset-0 flex items-center justify-center'>
          <ButtonLoader />
        </span>
      )}
    </>
  )

  if (href) {
    return (
      <Link href={href} className={combinedClassName} {...props}>
        {innerContent}
      </Link>
    )
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      className={combinedClassName}
      {...props}
    >
      {innerContent}
    </button>
  )
}
