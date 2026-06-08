'use client'
import { useState } from 'react'
import TestimonialCarousel from './TestimonialCarousel'
import CarouselDots from '../core/CarouselDots'
import FadeUpSection from '../core/FadeUpAnimation'
import SectionHeading from '../core/SectionHeading'

export default function TestimonialSection() {
  const [carouselApi, setCarouselApi] = useState(null)
  return (
    <section>
      <div className="container">
        <div className="grid grid-cols-12 gap-4">
          <div className="col-span-12 sm:col-span-4">
            <div className="flex flex-col gap-4 sm:gap-5 md:gap-10 xl:gap-24 ">
              <FadeUpSection>
                <SectionHeading className="md:w-7/12 2xl:w-6/12">
                  What members say
                </SectionHeading>
              </FadeUpSection>
              <div>
                <div className="hidden sm:block">
                  <CarouselDots api={carouselApi} />
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-12 sm:col-span-8">
            <TestimonialCarousel onApiReady={setCarouselApi} />
          </div>
        </div>
        <div className="w-full mt-6 sm:hidden">
          <CarouselDots api={carouselApi} />
        </div>
      </div>
    </section>
  )
}
