'use client'

import { useState } from 'react'
import { useSelector } from 'react-redux'
import LoginModal from '../modals/LoginModal'
import { loginLinks } from '@/constants/login-links'
import MemberRegisterModal from '../modals/MemberRegisterModal'

export default function LoginButtons({
  className = '',
  allowedTypes = [],
  customLabel = null, // Applies to all links if provided
  labelsByType = {}, // Override per type,
  openAffiliateRegisterModal
}) {
  const user = useSelector((state) => state?.user)

  const [loginType, setLoginType] = useState('')
  const [openLoginModal, setOpenLoginModal] = useState(false)
  const [openRegisterModal, setOpenRegisterModal] = useState(false)

  const handleOpenModal = (type) => {
    setLoginType(type)
    setOpenLoginModal(true)
  }

  const handleOpenLoginModal = (type = 'Member') => {
    setLoginType(type)
    setOpenLoginModal(true)
  }

  const openMemberRegisterModal = () => {
    setOpenLoginModal(false)
    setOpenRegisterModal(true)
  }

  if (user?.isLoggedIn) return null

  const filteredLinks = allowedTypes.length
    ? loginLinks.filter((link) => allowedTypes.includes(link.type))
    : loginLinks

  return (
    <>
      {filteredLinks.map((link, index) => (
        <button
          key={index}
          onClick={() => handleOpenModal(link.type)}
          className={`font-cygre-medium cursor-pointer text-sm text-[#B9B9B9] duration-300 hover:text-white lg:text-base ${className}`}
        >
          {customLabel || labelsByType[link.type] || link.label}
        </button>
      ))}

      {openLoginModal && (
        <LoginModal
          open={openLoginModal}
          onClose={() => setOpenLoginModal(false)}
          type={loginType}
          openMemberRegisterModal={openMemberRegisterModal}
          openAffiliateRegisterModal={openAffiliateRegisterModal}
        />
      )}

      {openRegisterModal && (
        <MemberRegisterModal
          open={openRegisterModal}
          onClose={() => setOpenRegisterModal(false)}
          openLogin={handleOpenLoginModal}
        />
      )}
    </>
  )
}
