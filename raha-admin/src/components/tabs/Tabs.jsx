'use client'

import { useEffect, useMemo, useState } from 'react'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

import TabsHeader from './TabsHeader'
import { cn } from '@/utils/class-utils'

const Tabs = ({
  scrollIntoViewPort = false,
  haveLoader = false,
  showLoader = false,
  tabs = [
    {
      title: '',
      icon: <></>,
      tabkey: '',
      component: () => <></>
    }
  ],
  tabParams = {},
  customActiveKey,
  customSetActive,
  updateUrl = true,
  tabClassName,
  activeClassName,
  className,
  wrapperClassName,
  activeComponentContainerClassName,
  callbackToExecuteForInterSection = () => {}
}) => {
  const pathname = usePathname()
  const router = useRouter()
  const searchParams = useSearchParams()
  const activeTabKey = updateUrl ? searchParams.get('tabkey') : customActiveKey
  const initialTab = tabs?.find((t) => t.tabkey === activeTabKey) || tabs[0]

  const [activeTab, setActiveTab] = useState(initialTab)

  const customActiveTab = useMemo(
    () =>
      customActiveKey
        ? tabs.find((t) => t.tabkey === customActiveKey)
        : undefined,
    [customActiveKey, tabs]
  )

  useEffect(() => {
    if (updateUrl && activeTab?.tabkey) {
      const newurl = `${pathname}?tabkey=${activeTab.tabkey}`
      router.replace(newurl, { scroll: false })
    }
  }, [activeTab, pathname, router, updateUrl])

  return (
    <div className={cn('flex flex-col gap-3', className)}>
      <TabsHeader
        haveLoader={haveLoader}
        showLoader={showLoader}
        activeTab={customActiveTab || activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab)
          customSetActive?.(tab)
        }}
        tabs={tabs}
        activeClassName={activeClassName}
        className={tabClassName}
        callbackToExecuteForInterSection={callbackToExecuteForInterSection}
        scrollIntoViewPort={scrollIntoViewPort}
        wrapperClassName={wrapperClassName}
      />
      <div className={cn('', activeComponentContainerClassName)}>
        {activeTab?.component && <activeTab.component {...tabParams} />}
      </div>
    </div>
  )
}

export default Tabs
