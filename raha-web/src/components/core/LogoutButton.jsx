'use client'

import Cookies from 'js-cookie'
import { useRouter } from 'next/navigation'
import { useDispatch } from 'react-redux'
import MainButton from '../core/MainButton'

import auth from '@/api/auth'
import { userRoleKey } from '@/constants/api-constants'
import { USER_ROLE } from '@/constants/app-constants'
import { makeProfilePOSTCall } from '@/helpers/api/api-call-handlers-client'
import { logoutUser } from '@/store/slices/userSlice'
import { useState } from 'react'

export default function LogoutButton() {
  const router = useRouter()
  const dispatch = useDispatch()
  const [isLoading, setIsLoading] = useState(false)

  const handleLogout = () => {
    const userRole = Cookies.get(userRoleKey)
    setIsLoading(true)
    makeProfilePOSTCall({
      urlPath: auth.logout,
      urlPrefix: USER_ROLE[userRole],
      finalCallBack: () => {
        dispatch(logoutUser())
        router.push('/')
        setIsLoading(false)
      }
    })
  }

  return (
    <MainButton
      onClick={handleLogout}
      className='w-full bg-[#A61300] py-3.5'
      isLoading={isLoading}
    >
      Logout
    </MainButton>
  )
}
