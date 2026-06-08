'use client'

import { cn } from '@/lib/utils'

export default function InputField({
  id,
  name,
  type = 'text',
  placeholder = 'Enter text',
  value,
  onChange,
  disabled = false,
  className = '',
  registerFn,
  ...props
}) {
  const baseClasses =
    'font-cygre-book text-base sm:text-lg bg-white/20 border border-white/10 rounded-[12px] px-3 py-2 md:py-4 md:px-5 outline-none leading-[1.2] text-white placeholder-white/50 backdrop-blur-2xl w-full'

  return (
    <input
      id={id || name}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      disabled={disabled}
      placeholder={placeholder}
      className={cn(
        baseClasses,
        className,
        disabled ? 'cursor-not-allowed opacity-50' : ''
      )}
      {...registerFn}
      {...props}
    />
  )
}
