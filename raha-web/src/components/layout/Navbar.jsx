'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import NavLinks from './Navlinks'
import MenuIcon from '../icons/MenuIcon'
import LoginButtons from './LoginButtons'
import NavbarDropDown from './NavbarDropDown'
import NavbarActionButton from './NavbarActionButton'
import { NAVBAR_ROUTES } from '@/constants/route-constants'
import WalletLabelChange from '../layout/WalletLabelChange'
import {
  Sheet,
  SheetTrigger,
  SheetContent,
  SheetClose,
  SheetHeader,
  SheetTitle
} from '../ui/sheet'
import Image from 'next/image'

export default function Navbar() {
  const pathname = usePathname()

  if (pathname?.startsWith('/scan')) {
    return null
  }

  return (
    <div>
      {/* desktop-nav  */}
      <div className='fixed z-10 hidden w-full lg:block'>
        <div className='container'>
          <div className='mt-8 flex items-center justify-between gap-0.5 rounded-xl border border-[#ffffff1c] bg-[#ffffff1c] py-3 ps-6 pe-3 shadow-[inset_2px_3px_8px_3px_#ffffff1c] backdrop-blur-xl'>
            <div className='flex gap-2 xl:gap-8'>
              <Link href='/'>
                <img src='/assets/logos/Raha-Logo.png' className='w-[100px]' alt='logo' />
              </Link>
              <div className='h-webkit-fill-available w-0.5 bg-gradient-to-b from-white/0 via-white/10 to-white/0'></div>
              <div className='flex items-center gap-2 xl:gap-4'>
                {NAVBAR_ROUTES.map((link, index) => (
                  <NavLinks
                    key={index}
                    href={link.href}
                    className='font-cygre-medium text-sm text-nowrap duration-300 xl:text-base'
                  >
                    {link.href === '/our-wallets' ? (
                      <WalletLabelChange />
                    ) : (
                      link.label
                    )}
                  </NavLinks>
                ))}
                {/* <NavbarDropDown /> */}
                <LoginButtons
                  allowedTypes={['Member']}
                  customLabel='Login'
                  className='text-xl text-white/70 duration-300 outline-none hover:text-white'
                />
              </div>
            </div>

            <NavbarActionButton className='lg:text-sm xl:text-xl' />
          </div>
        </div>
      </div>

      {/* responsive nav */}
      <div className='fixed z-10 w-full lg:hidden'>
        <div className='container'>
          <div className='mt-4 flex items-center justify-between gap-0.5 rounded-xl border border-[#ffffff1c] bg-[#ffffff1c] p-3 backdrop-blur-xl'>
            <Link href='/'>
              <img src='/assets/logos/Raha-Logo.png' className='w-[80px]' alt='logo' />
            </Link>
            <Sheet>
              <SheetTrigger asChild>
                <MenuIcon
                  className='cursor-pointer text-white'
                  width={36}
                  height={36}
                />
              </SheetTrigger>
              <SheetContent side='right' className='border-0 bg-black'>
                <SheetHeader>
                  <SheetTitle className='font-cygre-semibold text-xl text-white'>
                    Menu
                  </SheetTitle>
                </SheetHeader>

                <div className='mt-5 flex flex-col items-center gap-4'>
                  {NAVBAR_ROUTES.map((link, index) => (
                    <SheetClose key={index} asChild>
                      <NavLinks
                        href={link.href}
                        className='font-cygre-medium text-xl duration-300'
                      >
                        {link.href === '/our-wallets' ? (
                          <WalletLabelChange />
                        ) : (
                          link.label
                        )}
                      </NavLinks>
                    </SheetClose>
                  ))}
                  <LoginButtons
                    allowedTypes={['Member']}
                    customLabel='Login'
                    className='text-xl text-white/70 duration-300 outline-none hover:text-white'
                  />
                  {/* <LoginButtons className='text-xl text-white/70 duration-300 outline-none hover:text-white' /> */}

                  <div className='mt-5'>
                    <SheetClose asChild>
                      <NavbarActionButton />
                    </SheetClose>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </div>
  )
}
