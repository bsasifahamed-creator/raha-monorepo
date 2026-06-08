'use client'

import Image from 'next/image'
import { useEffect, useState } from 'react'
import Autoplay from 'embla-carousel-autoplay'

import FadeUpSection from '../core/FadeUpAnimation'
import { Carousel, CarouselContent, CarouselItem } from '../ui/carousel'

/**
 * Props:
 *  - onApiReady: function(api) => parent receives the embla api (or null)
 */
export default function TestimonialCarousel({ onApiReady }) {
  const [api, setApi] = useState(null)

  useEffect(() => {
    if (onApiReady) onApiReady(api)
  }, [api, onApiReady])

  const testimonials = [
    {
      image: '/assets/dynamic/images/testimonial-img-1.webp',
      plan: 'Member - Pulse Plan',
      name: 'Omar H, Dubai',
      quote:
        'Once I got my pulse wallet, I started using it across cafés, fitness centers, and pharmacies. The savings really add up — and it’s all tracked in one place.'
    },
    {
      image: '/assets/dynamic/images/testimonial-img-2.webp',
      plan: 'Member - Core Plan',
      name: 'Nabil A, Ras Al Khaimah',
      quote:
        'I didn’t even have to download an app. Just showed my card from WhatsApp and got instant discounts. Amazing experience!'
    },
    {
      image: '/assets/dynamic/images/testimonial-img-3.webp',
      plan: 'Member - Pulse Plan',
      name: 'Lina T, Ajman',
      quote:
        'For my regular checkups, I don’t have to travel anymore. The card includes online doctor calls and home sample collection — it’s really helpful.'
    },
    {
      image: '/assets/dynamic/images/testimonial-img-4.webp',
      plan: 'Member - Zenith Plan',
      name: 'Sandeep M, Dubai',
      quote:
        'Gym recovery used to cost a bomb, but the Zenith card covers it all. Cryotherapy, PT sessions, even guided stretching. My recovery time’s much faster now.'
    }
  ]

  return (
    <FadeUpSection>
      <Carousel
        setApi={setApi}
        plugins={[
          Autoplay({
            delay: 4000,
            stopOnInteraction: false,
            stopOnMouseEnter: true
          })
        ]}
        opts={{
          align: 'start',
          loop: true
        }}
        className='w-full'
      >
        <CarouselContent>
          {testimonials.map((item, index) => (
            <CarouselItem key={index}>
              <div className='flex gap-6'>
                <div className='aspect-[3/4] h-auto w-1/3 shrink-0 overflow-hidden rounded-2xl'>
                  <Image
                    src={item.image}
                    alt={`${item.name} Testimonial`}
                    width={300}
                    height={400}
                    className='h-full w-full object-cover'
                  />
                </div>
                <div className='h-webkit-fill-available flex flex-col justify-between gap-4'>
                  <div className='flex flex-col gap-1'>
                    <h5 className='font-cygre-semibold text-xs leading-[1.2] text-white/50 xl:text-[13px] 2xl:text-[14px]'>
                      {item.plan}
                    </h5>
                    <h6 className='font-cygre-semibold text-sm text-white xl:text-lg 2xl:text-xl'>
                      {item.name}
                    </h6>
                  </div>
                  <p className='font-cygre-semibold text-lg leading-[1.2] text-white/80 md:text-xl lg:text-2xl xl:text-3xl'>
                    “<span>{item.quote}</span>”
                  </p>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </FadeUpSection>
  )
}
