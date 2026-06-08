'use client'

import { useState } from 'react'
import { useSelector } from 'react-redux'
import auth from '@/api/auth'
import ProfileCard from './ProfileCard'
import { cn } from '@/utils/class-utils'
import { failedToast } from '@/methods/toastHelper'
import { logoutUser } from '@/methods/auth/logout_user'
import { sanitizeResponseMessage } from '@/utils/stringUtils'
import { makeProfilePOSTCall } from '@/methods/APICallHandlers'
import LogoutConformation from '../modal/logout-modals/LogOutConfirmation'

const LogoutMenu = ({ menuCollpased }) => {
  const adminProfile = useSelector((state) => state?.user)

  const [dialog, setDialog] = useState(false)
  const [isLoading, setLoading] = useState(false)

  const handleLogout = () => {
    setLoading(true)

    makeProfilePOSTCall({
      urlPath: auth.logout,
      successCallBack: () => {
        logoutUser()
        setDialog(false)
      },
      errorCallBack: (err) => {
        failedToast(sanitizeResponseMessage(err?.message))
      },
      finalCallBack: () => {
        setLoading(false)
      }
    })
  }

  return (
    <div className={cn('-mb-4', menuCollpased && 'mb-1')}>
      <ProfileCard
        name={adminProfile?.name}
        logoutOnclick={() => setDialog(true)}
        isSidebarLogout={true}
        menuCollpased={menuCollpased}
      />
      {dialog && (
        <LogoutConformation
          isPrimaryButtonLoading={isLoading}
          isOpen={true}
          closeButtonClick={() => setDialog(false)}
          onConfirm={() => handleLogout()}
        />
      )}
    </div>
  )
}

export default LogoutMenu
