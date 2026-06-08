'use client'

import { useSelector } from 'react-redux'
import Cookies from 'js-cookie'

import MainButton from '../core/MainButton'
import { userRoleKey } from '@/constants/api-constants'

export default function NavbarActionButton({ className }) {
  const user = useSelector((state) => state?.user)
  const isLoggedIn = user?.isLoggedIn

  const userRole = Cookies.get(userRoleKey)
  const isMember = userRole === 'Member'

  return (
    <MainButton
      className={className}
      href={
        isLoggedIn
          ? isMember
            ? '/dashboard/member'
            : '/dashboard/affiliate'
          : '/#plans-section'
      }
    >
      {isLoggedIn ? 'My Account' : 'Activate Your Wallet'}
    </MainButton>
  )
}
