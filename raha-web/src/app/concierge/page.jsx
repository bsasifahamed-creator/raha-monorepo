import ConciergeBanner from '@/components/concierge/ConciergeBanner'
import ContactInfoCards from '@/components/concierge/ContactInfoCards'
import GetInTouchForm from '@/components/concierge/GetInTouchForm'
import SectionHeading from '@/components/core/SectionHeading'
import React from 'react'

const page = () => {
  return (
    <div className='section-layout-gap'>
      <ConciergeBanner />
      <div className='container flex flex-col gap-6 md:gap-8 lg:gap-10 xl:gap-14 2xl:gap-16'>
        <SectionHeading>Get in Touch</SectionHeading>
        <div className='flex gap-4 flex-col lg:flex-row'>
          <GetInTouchForm />
          <ContactInfoCards />
        </div>
      </div>
    </div>
  )
}

export default page
