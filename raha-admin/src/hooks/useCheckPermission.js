import { useCallback } from 'react'
import USER_PERMISSIONS from '@/constants/permissions/userPermissions'

export const useCheckPermission = () => {
  const userPermissions = USER_PERMISSIONS['admin']

  return useCallback(
    (moduleName, action) => {
      if (moduleName && action) {
        return (
          userPermissions
            ?.find((each) => each?.module === moduleName)
            ?.action?.includes(action) || false
        )
      }
      return null
    },
    [userPermissions]
  )
}
