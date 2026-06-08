'use client'

import { useState } from 'react'
import Image from 'next/image'

import MainButton from '../core/MainButton'
import FadeUpSection from '../core/FadeUpAnimation'
import SectionHeading from '../core/SectionHeading'
import PartnerWithUsModal from '../modals/PartnerWithUsModal'

export default function JoinDamanSection() {
  const [isModalOpen, setIsModalOpen] = useState(false)

  return (
    <section className='mx-2'>
      <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[url('/assets/images/home-join-daman-section-bg.webp')] bg-cover bg-center bg-no-repeat">
        <Image
          src='/assets/images/home-join-daman-img.webp'
          alt='Join Raha'
          width={800}
          height={800}
          className='absolute right-0 bottom-0 h-auto w-50 sm:w-60 md:w-96 lg:w-[480px] xl:w-[520px] 2xl:w-[600px]'
        />
        <div className='container'>
          <div className='grid grid-cols-12 gap-4 pt-6 pb-48 sm:pt-12 md:py-18 xl:py-28 2xl:py-36'>
            <div className='col-span-12 md:col-span-6 xl:col-span-7'>
              <div className='flex flex-col items-start gap-4 sm:gap-8'>
                <FadeUpSection>
                  <SectionHeading>
                    Join the Raha Partner Network.
                  </SectionHeading>
                </FadeUpSection>
                <div className='font-cygre-book flex flex-col gap-2 text-sm text-[#9A9A9A] sm:gap-6 lg:text-base xl:text-lg 2xl:text-xl'>
                  <FadeUpSection>
                    <p>
                      Become part of a growing ecosystem that connects service
                      providers with a ready audience of paying members.
                    </p>
                  </FadeUpSection>
                  <FadeUpSection>
                    <p>
                      Enjoy free enrollment, increased footfall, and brand
                      visibility across our digital channels.
                    </p>
                  </FadeUpSection>
                </div>
                <FadeUpSection>
                  <MainButton onClick={() => setIsModalOpen(true)}>
                    Partner With Us
                  </MainButton>
                </FadeUpSection>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isModalOpen && (
        <PartnerWithUsModal
          open={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      )}
    </section>
  )
}
