'use client'

import { useState } from 'react'
import DashboardTabButton from './DashboardTabButton'
import LogoutModal from '../modals/LogoutModal'
export default function LogoutModalSection() {
  const [logoutOpen, setLogoutOpen] = useState(false)
  return (
    <>
      <DashboardTabButton
        onClick={() => setLogoutOpen(true)}
        className='hover:from-[#ff000010] hover:to-[#ff00001a] hover:text-[#ff3c3c]'
      >
        Log Out
      </DashboardTabButton>
      <LogoutModal open={logoutOpen} onOpenChange={setLogoutOpen} />
    </>
  )
}
