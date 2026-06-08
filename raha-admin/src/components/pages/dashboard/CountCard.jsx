import DivLoader from '@/components/loaders/DivLoader'

const CountCard = ({
  cardIcon,
  count,
  amount,
  title = '',
  description = '',
  isCardsLoading = false,
  countColor,
  bgColor,
  borderColor
}) => {
  const Icon = cardIcon
  return (
    <div
      className='flex flex-col rounded-2xl p-[1px]'
      style={{
        background: `linear-gradient(to bottom, ${borderColor}, #E3E6EA)`
      }}
    >
      <div className='rounded-t-2xl bg-white drop-shadow-[0px_8px_24px_#19213D1F]'>
        <div
          className={`flex w-full justify-between rounded-t-2xl border-b border-b-[#E3E6EA] px-4 py-3 ${bgColor}`}
        >
          {isCardsLoading ? (
            <DivLoader containerClassName='w-1/4' colClassName='h-[35px]' />
          ) : (
            <span className={`text-[24px] font-bold ${countColor}`}>
              {amount ? `${amount}` : count}
            </span>
          )}

          <Icon />
        </div>
      </div>

      <div className='flex grow flex-col gap-1 rounded-b-2xl bg-white p-4'>
        <span className='text-xs font-semibold text-[#666F8D]'>{title}</span>
        <span className='text-[10px] text-[#959DC0]'>{description}</span>
      </div>
    </div>
  )
}

export default CountCard
