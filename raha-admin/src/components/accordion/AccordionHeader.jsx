import { cn } from '@/utils/class-utils'
import AccordionChevron from './AccordionChevron'
import TickIcon from '../Icons/TickIcon'
import { TabTickIcon } from '../Icons'

const AccordionHeader = ({
  isOpen,
  setIsOpen = () => {},
  title,
  Icon,
  iconParams = { width: 32, height: 32 },
  children,
  wrapperClassName,
  headerChildren = null,
  isVerified = false,
  className
}) => {
  return (
    <button
      onClick={() => setIsOpen(!isOpen)}
      className={cn(
        'flex justify-between items-center cursor-pointer',
        wrapperClassName
      )}
    >
      <div>
        {children || (
          <div
            className={cn(
              'flex items-center gap-4 text-primary_text font-semibold text-base',
              className
            )}
          >
            {Icon && <Icon {...iconParams} />}
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2">
                <div>{title}</div>
                {isVerified && (
                  <div className="mt-1">
                    {/* <TickIcon className={'text-[#01A922]'} height={18} width={18} /> */}
                    <TabTickIcon/>
                  </div>
                )}
              </div>
              {headerChildren && headerChildren}
            </div>
          </div>
        )}
      </div>

      <AccordionChevron
        className={cn(
          'text-secondary_text transition-all duration-200 ease-in-out',
          isOpen && 'text-primary rotate-180'
        )}
      />
    </button>
  )
}

export default AccordionHeader
