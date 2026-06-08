'use client'
import { contactDetails } from '@/constants/contact-details'
import Link from 'next/link'
import React from 'react'
import Mail from '../icons/concierge/Mail'
import Location from '../icons/concierge/Location'
import Facebook from '../icons/social media/Facebook'
import Instagram from '../icons/social media/Instagram'
import Phone from '../icons/concierge/Phone'
import FadeUpSection from '../core/FadeUpAnimation'
import XIcon from '../icons/social media/XIcon'

const ContactInfoCards = () => {
  const contactItems = [
    {
      label: 'Phone',
      icon: Phone,
      content: contactDetails.phone,
      prefix: 'tel:'
    },
    {
      label: 'Email',
      icon: Mail,
      content: contactDetails.email,
      prefix: 'mailto:'
    },
    {
      label: 'Office Address',
      icon: Location,
      content: contactDetails.address,
      href: contactDetails.location
    }
  ]
  const socialLinks = [
    { Icon: Facebook, link: contactDetails.facebook },
    { Icon: Instagram, link: contactDetails.instagram },
    { Icon: XIcon, link: contactDetails.x }
  ]
  return (
    <div className='flex w-full flex-col gap-5 lg:max-w-[462px]'>
      {contactItems.map(({ icon, label, content, prefix, href }, index) => (
        <ContactCard
          key={index}
          icon={icon}
          label={label}
          content={content}
          prefix={prefix}
          href={href}
        />
      ))}
      <FadeUpSection className='flex flex-col items-center gap-4'>
        <p className='text-sm text-[#888888]'>Social Media Links</p>
        <div className='flex gap-6 text-white'>
          {socialLinks.map(({ Icon, link }, index) => (
            <Link href={link} key={index}>
              <Icon width={36} height={36} />
            </Link>
          ))}
        </div>
      </FadeUpSection>
    </div>
  )
}

const ContactCard = ({ icon: Icon, label, content, prefix, href }) => {
  return (
    <FadeUpSection>
      <div className='group flex items-start gap-5 rounded-xl border border-[#FFFFFF1A] p-4 text-white lg:p-8'>
        <Icon
          width={58}
          height={58}
          className='transition-all duration-300 group-hover:-translate-y-1 w-10 h-10 lg:w-14 lg:h-14 shrink-0'
          color={'#D180FF'}
        />
        <div className='flex flex-col items-start gap-2 lg:gap-4'>
          <p className='font-cygre-medium text-sm text-[#888888]'>{label}</p>
          <LinkWrapper value={content} prefix={prefix} href={href}>
            <p className='font-cygre-medium text-sm lg:text-lg'>{content}</p>
          </LinkWrapper>
        </div>
      </div>
    </FadeUpSection>
  )
}
export const LinkWrapper = ({
  noLink = false,
  prefix = '',
  value = '',
  href,
  className = 'hover:text-white/65 transition-all duration-300',
  children
}) => {
  return noLink ? (
    <div className={className}>{children}</div>
  ) : (
    <Link
      target='_blank'
      className={className}
      href={
        href
          ? href
          : prefix + (value ? value.toString()?.replace?.(' ', '') : '')
      }
      onClick={(e) => e.stopPropagation()}
    >
      {children}
    </Link>
  )
}
export default ContactInfoCards
