import { twMerge } from 'tailwind-merge'
export default function SectionHeading({ children, className }) {
  const baseClasses =
    'font-cygre-medium text-3xl sm:text-4xl lg:text-[43px] xl:text-6xl text-white leading-[1.2]'
  return (
    <h2 className={twMerge(baseClasses, className)}>
      {children}
    </h2>
  )
}
