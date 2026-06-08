import { twMerge } from 'tailwind-merge'
export default function BannerHeading({ children, className }) {
  const baseClasses =
    'font-cygre-medium text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-white leading-[1.1]'
  return <h1 className={twMerge(baseClasses, className)}>{children}</h1>
}
