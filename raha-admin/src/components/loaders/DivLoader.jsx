import { cn } from '@/utils/class-utils'

const DivLoader = ({
  rows = 1,
  columns = 1,
  containerClassName = '',
  rowClassName = '',
  colClassName = ''
}) => {
  return (
    <div className={cn('flex flex-col gap-[6px]', containerClassName)}>
      {[...Array(rows)].map((_, rIndex) => (
        <div
          key={rIndex}
          className={cn(
            'flex items-center justify-between gap-[2px]',
            rowClassName
          )}
        >
          {[...Array(columns)].map((_, cIndex) => (
            <div
              key={cIndex}
              className={cn(
                'h-full w-full animate-pulse rounded-md bg-[#C5CEDA]/50 px-2 py-2',
                colClassName
              )}
            />
          ))}
        </div>
      ))}
    </div>
  )
}

export default DivLoader
