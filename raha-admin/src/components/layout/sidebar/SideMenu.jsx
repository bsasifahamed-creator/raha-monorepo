'use client'

import Link from 'next/link'
import { useSelector } from 'react-redux'
import { usePathname } from 'next/navigation'

import MenuItem from './MenuItem'
// import useGetCountFromStore from '@/hooks/useGetCountFromStore'
import { useCheckPermission } from '@/hooks/useCheckPermission'
import { SIDEBAR_ROUTES } from '@/constants/sidebar/sidebar-routes'
import { PERMISSION_ACTIONS } from '@/constants/permissions/userPermissions'

const SideMenu = ({ menuCollpased = false }) => {
  const pathname = usePathname()
  const isSuperUser = useSelector(
    (state) => state?.user?.usergroup?.isSuperUser
  )

  // const count = useGetCountFromStore()
  const checkPermission = useCheckPermission()

  return (
    <div className='mt-5 flex grow flex-col gap-0.5 overflow-x-hidden overflow-y-hidden hover:overflow-auto'>
      {SIDEBAR_ROUTES.map((item, index) => {
        const isActive = item.haveSubRoutes
          ? item?.subRoutes.some((r) => pathname.startsWith(r.href))
          : pathname.startsWith(item.href)

        if (item.haveSubRoutes) {
          const subRoutes = item.subRoutes?.filter((i) =>
            isSuperUser
              ? true
              : checkPermission(i.moduleName, PERMISSION_ACTIONS.LIST)
          )

          return (
            subRoutes?.length > 0 && (
              <MenuItem
                key={index}
                {...item}
                isActive={isActive}
                pathname={pathname}
                menuCollpased={menuCollpased}
                subRoutes={subRoutes}
              />
            )
          )
        }

        if (
          isSuperUser ||
          checkPermission(item.moduleName, PERMISSION_ACTIONS.LIST) ||
          item.isPublic
        ) {
          return (
            <Link key={index} href={item.href}>
              <MenuItem
                {...item}
                isActive={isActive}
                pathname={pathname}
                menuCollpased={menuCollpased}
                // count={count}
              />
            </Link>
          )
        }

        return null
      })}
    </div>
  )
}

export default SideMenu
