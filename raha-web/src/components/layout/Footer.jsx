'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { usePathname } from 'next/navigation'

import LoginButtons from './LoginButtons'
import MainButton from '../core/MainButton'
import LoginModal from '../modals/LoginModal'
import FadeUpSection from '../core/FadeUpAnimation'
import WalletLabelChange from '../layout/WalletLabelChange'
import { NAVBAR_ROUTES } from '@/constants/route-constants'
import { contactDetails } from '@/constants/contact-details'
import AffiliateRegisterModal from '../modals/AffiliateRegisterModal'

import CallIcon from '../icons/CallIcon'

export default function Footer() {
  const pathname = usePathname()
  const [loginOpen, setLoginOpen] = useState(false)
  const [loginType, setLoginType] = useState('Member')
  const [affiliateOpen, setAffiliateOpen] = useState(false)

  if (pathname?.startsWith('/scan')) {
    return null
  }

  const openLoginModal = (type = 'Member') => {
    setLoginType(type)
    setLoginOpen(true)
  }

  const openAffiliateRegisterModal = () => {
    setLoginOpen(false)
    setAffiliateOpen(true)
  }

  return (
    <section className="bg-[url('/assets/images/footer-bg.webp')] bg-cover bg-top bg-no-repeat">
      <div className='container'>
        <div className='flex flex-col gap-14 pt-10 pb-6 sm:pt-16 lg:pt-20 xl:pb-8'>
          <div className='flex flex-col gap-8'>
            <div className='flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center'>
              <div className='flex flex-col gap-2'>
                <FadeUpSection>
                  <h3 className='font-cygre-semibold text-2xl text-white lg:text-3xl'>
                    Need help choosing a plan?
                  </h3>
                </FadeUpSection>
                <FadeUpSection>
                  <p className='font-cygre-book text-sm text-white/50 lg:text-base'>
                    Chat with our team to find the right fit — Core, Pulse, or
                    Zenith. Transparent pricing, VAT shown.
                  </p>
                </FadeUpSection>
              </div>
              <FadeUpSection>
                <MainButton
                  href={`tel:${contactDetails.phone}`}
                  Icon={CallIcon}
                >
                  Call Us Now
                </MainButton>
              </FadeUpSection>
            </div>
            <div className='h-[1px] w-full bg-white/10'></div>
          </div>

          {/* Company Info */}
          <div className='flex flex-col gap-10 lg:gap-16 xl:gap-20'>
            <div className='grid grid-cols-12 gap-y-8 sm:gap-4'>
              <div className='col-span-12 sm:col-span-5'>
                <div className='flex flex-col items-start gap-2 sm:gap-6 md:gap-10'>
                  <FadeUpSection>
                    <Link href='/'>
                      <img src='/assets/logos/Raha-Logo.png' className='w-[100px] sm:w-[150px]' alt='logo' />
                    </Link>
                  </FadeUpSection>
                  <FadeUpSection>
                    <p className='font-cygre-book text-xs text-white/50 sm:w-8/12 lg:text-base 2xl:w-6/12 2xl:text-sm'>
                      Save on healthcare and wellness with instant WhatsApp QR
                      cards and a trusted partner network.
                    </p>
                  </FadeUpSection>
                </div>
              </div>

              {/* Links */}
              <div className='col-span-6 sm:col-span-4 md:col-span-5'>
                <FadeUpSection>
                  <div className='flex flex-col items-start gap-1'>
                    {NAVBAR_ROUTES.map((link, index) => (
                      <Link
                        key={index}
                        href={link.href}
                        className='font-cygre-medium text-sm text-[#B9B9B9] duration-300 hover:text-white lg:text-base'
                      >
                        {link.href === '/our-wallets' ? (
                          <WalletLabelChange />
                        ) : (
                          link.label
                        )}
                      </Link>
                    ))}

                    <LoginButtons
                      openAffiliateRegisterModal={openAffiliateRegisterModal}
                    />

                    <button
                      onClick={() => setAffiliateOpen(true)}
                      className='font-cygre-medium cursor-pointer text-sm text-[#B9B9B9] duration-300 hover:text-white lg:text-base'
                    >
                      Become an Affiliate
                    </button>
                  </div>
                </FadeUpSection>
              </div>

              {/* Call & WhatsApp */}
              <div className='col-span-6 sm:col-span-3 md:col-span-2'>
                <div className='flex justify-end'>
                  <FadeUpSection>
                    <div className='flex items-center gap-2'>
                      {[
                        {
                          href: `tel:${contactDetails.phone}`,
                          src: '/assets/icons/float-call-icon.svg',
                          alt: 'Call Us'
                        },
                        {
                          href: `https://wa.me/${contactDetails.phone}`,
                          src: '/assets/icons/float-whatsapp-icon.svg',
                          alt: 'WhatsApp Us'
                        }
                      ].map((item, index) => (
                        <Link
                          key={index}
                          href={item.href}
                          className='duration-300 hover:opacity-80'
                        >
                          <Image
                            src={item.src}
                            width={80}
                            height={80}
                            alt={item.alt}
                            className='aspect-square w-12 sm:w-16'
                          />
                        </Link>
                      ))}
                    </div>
                  </FadeUpSection>
                </div>
              </div>
            </div>

            <p className='font-cygre-book text-xs text-white/30'>
              © {new Date().getFullYear()} Raha Your Lifestyle Wallet.
              All rights reserved.
            </p>
          </div>
        </div>
      </div>

      <LoginModal
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        type={loginType}
        openAffiliateRegisterModal={openAffiliateRegisterModal}
      />

      <AffiliateRegisterModal
        open={affiliateOpen}
        onClose={() => setAffiliateOpen(false)}
        openLogin={openLoginModal}
      />
    </section>
  )
}
