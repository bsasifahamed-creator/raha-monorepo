import { twMerge } from 'tailwind-merge'
export default function BannerBadge({ text = '', className = '' }) {
  const baseClasses =
    'font-cygre-semibold text-sm text-white/80 px-4 pt-2.5 pb-2 rounded-full bg-[#ffffff0e] border border-white/10 backdrop-blur-2xl leading-[1.2]'
  return <span className={twMerge(baseClasses, className)}>{text}</span>
}
