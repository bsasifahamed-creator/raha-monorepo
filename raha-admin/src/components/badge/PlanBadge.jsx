import { cn } from '@/utils/class-utils'
import { PLAN_STYLES } from '@/constants/planStyle/planStyle'

export default function PlanBadge({ plan, className }) {
  const style = PLAN_STYLES[plan]

  return (
    <div
      className={cn(
        'flex w-[80px] items-center justify-center rounded-full border-[1px] px-1 py-1 text-[10px] font-semibold text-white',
        style?.border,
        style?.bg,
        className
      )}
    >
      <span
        className={cn(
          'bg-clip-text pt-[1px] text-[12px] leading-none font-medium text-transparent',
          style?.textGradient
        )}
      >
        {plan}
      </span>
    </div>
  )
}
