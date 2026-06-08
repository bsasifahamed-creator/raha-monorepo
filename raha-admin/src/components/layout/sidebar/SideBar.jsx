'use client'

import { useEffect, useRef, useState } from 'react'

import SideMenu from './SideMenu'
import { cn } from '@/utils/class-utils'
import { SideBarLogo } from '../../logo/Logo'
import LogoutMenu from '@/components/sidebar/LogOutMenu'

import { SidebarIcon } from '../../Icons'

const SideBar = () => {
  const sidebarRef = useRef(null)

  const [isNarrow, setIsNarrow] = useState(false)
  const [menuCollapsed, setMenuCollapsed] = useState(false)
  const [isTabletScreen, setIsTabletScreen] = useState(false)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const handleWidth = () => {
        if (window?.innerWidth <= 1024) {
          setIsTabletScreen(true)
          setMenuCollapsed(true)
        } else {
          setIsTabletScreen(false)
        }
      }
      handleWidth()
      window.addEventListener('resize', handleWidth)
      return () => {
        window.removeEventListener('resize', handleWidth)
      }
    }
  }, [])

  useEffect(() => {
    if (!sidebarRef.current) return
    const observer = new ResizeObserver(([entry]) => {
      const width = entry.contentRect.width
      setIsNarrow(width < 150)
    })
    observer.observe(sidebarRef.current)

    return () => observer.disconnect()
  }, [])

  const sidebarIsCollapsed = isTabletScreen || menuCollapsed

  return (
    <aside className={cn(sidebarIsCollapsed && 'me-[97px]', 'print:hidden')}>
      <div
        ref={sidebarRef}
        className={cn(
          'group/sidebar flex h-full w-[296px] flex-col gap-5 bg-[#F7F8FA] p-6 pb-4 transition-all duration-200 ease-out',
          sidebarIsCollapsed &&
            'fixed left-0 z-10 max-w-[97px] shadow-xl hover:max-w-[296px]'
        )}
      >
        <div className='flex items-center justify-between'>
          <SideBarLogo
            hideText={isNarrow}
            className={cn('group-hover/sidebar:block')}
          />

          {!isTabletScreen && (
            <button
              type='button'
              className={cn(
                'cursor-w-resize group-hover/sidebar:block',
                menuCollapsed && 'hidden'
              )}
              onClick={() => setMenuCollapsed((prev) => !prev)}
            >
              <SidebarIcon
                width={16}
                height={16}
                className='text-secondary_text'
              />
            </button>
          )}
        </div>

        <SideMenu menuCollpased={menuCollapsed} />
        <LogoutMenu menuCollpased={menuCollapsed} />
      </div>
    </aside>
  )
}

export default SideBar
