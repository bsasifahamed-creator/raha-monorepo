'use client'

import { useState } from 'react'
import { useSelector } from 'react-redux'
import LoginModal from '../modals/LoginModal'
import DropDownStyled from '../core/DropDownStyled'
import { loginLinks } from '@/constants/login-links'

export default function NavbarDropDown() {
  const user = useSelector((state) => state?.user)

  const [openModal, setOpenModal] = useState(false)
  const [loginType, setLoginType] = useState('')

  const handleOpenModal = (type) => {
    setLoginType(type)
    setOpenModal(true)
  }

  const dropdownItems = loginLinks.map((item) => ({
    label: item.label,
    onClick: () => handleOpenModal(item.type)
  }))

  if (user?.isLoggedIn) return <></>

  return (
    <>
      <DropDownStyled label='Login' items={dropdownItems} />
      {openModal && (
        <LoginModal
          open={openModal}
          onClose={() => setOpenModal(false)}
          type={loginType}
        />
      )}
    </>
  )
}
