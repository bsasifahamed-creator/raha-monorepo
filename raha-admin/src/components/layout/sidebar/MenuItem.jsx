// import CountBadge from '@/components/badge/CountBadge'
import { cn } from '@/utils/class-utils'
import Link from 'next/link'
import { useEffect, useState } from 'react'

const MenuItem = ({
  title,
  icon: Icon,
  haveSubRoutes,
  subRoutes = [],
  isActive,
  pathname,
  children,
  onClick,
  menuCollpased,
  haveCount = false,
  count,
  countKey
}) => {
  return !haveSubRoutes ? (
    <div
      className={cn(
        'text-secondary_text hover:text-primary_text group rounded-lg px-3 py-[11.5px] text-sm transition-all duration-200 ease-out',
        isActive && 'text-primary_text shadow-card bg-white'
      )}
    >
      <div
        className='relative flex cursor-pointer items-center gap-2'
        onClick={onClick}
      >
        <Icon
          width={20}
          height={20}
          className={cn(
            'text-placeholder group-hover:text-primary hover:text-primary transition-all duration-200 ease-out',
            isActive && 'text-primary'
          )}
        />
        <span
          className={cn('group-hover/sidebar:block', menuCollpased && 'hidden')}
        >
          {title}
        </span>

        {/* {haveCount && countKey && count[countKey] > 0 && (
          <div
            className={cn(
              'ml-auto group-hover/sidebar:block',
              menuCollpased && 'hidden'
            )}
          >
            <CountBadge count={count[countKey]} count={10} />
          </div>
        )} */}

        {haveCount && countKey && count[countKey] > 0 && (
          <div
            className={cn(
              'absolute top-[-8px] right-[-8px] ml-auto aspect-square w-[8px] rounded-full bg-[#D4A000] group-hover/sidebar:hidden',
              !menuCollpased && 'hidden'
            )}
          >
            {/* <span className='w-1 h-1 bg-[#D4A000]'>dd</span> */}
          </div>
        )}
      </div>
      {children}
    </div>
  ) : (
    <SubMenu
      title={title}
      icon={Icon}
      subRoutes={subRoutes}
      pathname={pathname}
      isActive={isActive}
      menuCollpased={menuCollpased}
    />
  )
}

const SubMenu = ({
  title,
  icon: Icon,
  subRoutes = [],
  pathname = '',
  isActive,
  menuCollpased = { menuCollpased }
}) => {
  const [showSubMenu, setShowSubMenu] = useState(isActive)

  useEffect(() => {
    setShowSubMenu(isActive)
  }, [isActive])

  return (
    <MenuItem
      title={title}
      icon={Icon}
      isActive={isActive || showSubMenu}
      onClick={() => setShowSubMenu(!showSubMenu)}
      menuCollpased={menuCollpased}
    >
      {showSubMenu && (
        <div
          className={cn(
            'ps-2 group-hover/sidebar:block',
            menuCollpased && 'hidden'
          )}
        >
          {subRoutes.map((item, index) => {
            const isActive = pathname.startsWith(item.href)
            return (
              <Link
                key={index}
                href={item.href}
                className={cn(
                  'group text-third_text hover:text-primary hover:border-primary flex items-center gap-2 border-s border-[#7E8396] py-2.5 text-xs',
                  isActive && 'border-primary text-primary'
                )}
              >
                <div
                  className={cn(
                    'group-hover:bg-primary h-[1px] w-3 bg-[#7E8396]',
                    isActive && 'bg-primary'
                  )}
                />
                {item.title}
              </Link>
            )
          })}
        </div>
      )}
    </MenuItem>
  )
}

export default MenuItem
