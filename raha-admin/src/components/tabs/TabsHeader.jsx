import { useEffect, useRef } from 'react'

import { cn } from '@/utils/class-utils'
import ContentLoader from '../loaders/ContentLoader'
import { useIntersectionObserver } from '@/hooks/useIntersectionObserver'

export const TabsHeader = ({
  callbackToExecuteForInterSection = () => {},
  haveLoader = false,
  showLoader = false,
  scrollIntoViewPort = true,
  tabs = [
    {
      title: '',
      tabkey: '',
      icon: <></>,
      component: () => <></>
    }
  ],
  activeTab = {},
  setActiveTab = () => {},
  wrapperClassName,
  className,
  activeClassName = ''
}) => {
  const scrollIntoViewPortRef = useRef()

  useEffect(() => {
    if (scrollIntoViewPortRef.current && scrollIntoViewPort) {
      scrollIntoViewPortRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
        inline: 'center'
      })
    }
  }, [activeTab, scrollIntoViewPort])

  const loaderRef = useRef(null)
  useIntersectionObserver({
    elementRef: loaderRef,
    options: { root: null, threshold: 1.0 },
    callbackToExecute: callbackToExecuteForInterSection
    // (target) => {
    //   if (target.isIntersecting && !isLoading) {
    //     setSkip((prev) => prev + limit)
    //   }
    // }
  })

  return (
    <div
      className={cn(
        'flex w-fit overflow-x-hidden rounded-xl bg-[#E8E8E8] p-1',
        wrapperClassName
      )}
    >
      {tabs?.map((tab) => {
        const isActive = tab.tabkey === activeTab?.tabkey
        return (
          //   <div
          //     ref={tab.tabkey === activeTab?.tabkey ? scrollIntoViewPortRef : null}
          //     key={tab.tabkey}
          //     className={cn(
          //       'relative shrink-0 grow mb-[.1rem] flex justify-center items-center'
          //     )}
          //   >
          //     <button
          //       onClick={() => setActiveTab(tab)}
          //       className={cn(
          //         'outline-none whitespace-nowrap flex px-3 py-2 rounded-t-lg bg-[#E5E6E8] text-xs font-medium text-gray_primary transition-colors duration-200 ease-out hover:bg-primary hover:text-[#F1F4FD]',
          //         className,
          //         activeTab?.tabkey === tab.tabkey &&
          //           'bg-primary text-[#F1F4FD] ' + activeClassName
          //       )}
          //     >
          //       {tab.title}
          //       {tab.icon && <tab.icon width={20} height={20} />}
          //     </button>
          //   </div>
          <button
            type='button'
            ref={
              tab.tabkey === activeTab?.tabkey ? scrollIntoViewPortRef : null
            }
            key={tab.tabkey}
            onClick={() => setActiveTab(tab)}
            className={cn(
              'flex w-[121px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg px-5 py-2 text-xs font-medium whitespace-nowrap text-[#404040] transition-colors duration-200 ease-in-out',
              // hover:bg-gradient-to-b hover:from-[#2C2C2C] hover:to-[#4B4B4B] hover:text-white
              className,
              isActive &&
                (activeClassName ||
                  'bg-gradient-to-b from-[#2C2C2C] to-[#4B4B4B] text-white')
            )}
          >
            {tab.title}
            {/* {tab.icon && <tab.icon width={20} height={20} />} */}
          </button>
        )
      })}
      {haveLoader && showLoader && (
        <div className='flex justify-center'>
          <ContentLoader
            iconClassName='w-[20px] h-[20px]'
            loadingText=''
            ref={loaderRef}
          />
        </div>
      )}
    </div>
  )
}

export default TabsHeader
