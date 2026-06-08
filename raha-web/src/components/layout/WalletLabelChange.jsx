'use client'

import { useSelector } from 'react-redux'

export default function WalletLabelChange() {
  const user = useSelector((state) => state?.user)
  const isLoggedIn = user?.isLoggedIn

  return <>{isLoggedIn ? 'My Wallet' : 'Our Wallet'}</>
}
