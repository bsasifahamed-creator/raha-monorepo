'use client'

import Link from 'next/link'
import Autoplay from 'embla-carousel-autoplay'

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext
} from '../ui/carousel'
import ImageWithFallback from '../core/image/ImageWithFallback'

export default function ServiceCarousel({ categories }) {
  const services = [
    {
      name: 'Fitness & Recovery',
      image: '/assets/images/services-providing/service-fitness-recovery.webp',
      link: '#'
    },
    {
      name: 'Health & Diagnostics',
      image:
        '/assets/images/services-providing/service-health-diagnostics.webp',
      link: '#'
    },
    {
      name: 'Nutrition & Metabolic Care',
      image:
        '/assets/images/services-providing/service-nutrition-metabolic-care.webp',
      link: '#'
    },
    {
      name: 'Elderly & Family Care',
      image: '/assets/images/services-providing/service-elderly-care.webp',
      link: '#'
    },
    {
      name: 'Mind & Balance',
      image: '/assets/images/services-providing/service-mind-balance.webp',
      link: '#'
    },
    {
      name: 'Fitness & Recovery',
      image: '/assets/images/services-providing/service-fitness-recovery.webp',
      link: '#'
    },
    {
      name: 'Health & Diagnostics',
      image:
        '/assets/images/services-providing/service-health-diagnostics.webp',
      link: '#'
    },
    {
      name: 'Nutrition & Metabolic Care',
      image:
        '/assets/images/services-providing/service-nutrition-metabolic-care.webp',
      link: '#'
    },
    {
      name: 'Elderly & Family Care',
      image: '/assets/images/services-providing/service-elderly-care.webp',
      link: '#'
    },
    {
      name: 'Mind & Balance',
      image: '/assets/images/services-providing/service-mind-balance.webp',
      link: '#'
    }
  ]

  return (
    <Carousel
      plugins={[
        Autoplay({
          delay: 2500,
          stopOnInteraction: false,
          stopOnMouseEnter: true
        })
      ]}
      opts={{
        align: 'start',
        loop: true
      }}
    >
      <CarouselContent className='mr-8'>
        {services.map((category, index) => (
          <CarouselItem
            key={index}
            className='basis-1/2 sm:basis-1/3 md:basis-1/4'
          >
            <Link href={category.link || '#'} className='group'>
              {/* <div
                className={`relative aspect-[91/115] overflow-hidden rounded-2xl border border-white/10`}
              >
                <ImageWithFallback
                  src={category.image}
                  alt={category.name}
                  fill
                  className='object-cover'
                  sizes='(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw'
                  priority={false}
                />
                <div className='absolute inset-0 h-full w-full bg-linear-to-b from-white from-0% via-white/35 via-20% to-white/0 to-40%'>
                  <div className='p-4'>
                    <h1 className='font-cygre-semibold text-lg leading-[1.2] text-black duration-300 group-hover:translate-y-3 lg:text-xl xl:text-2xl 2xl:text-[28px]'>
                      {category.name}
                    </h1>
                  </div>
                </div>
              </div> */}
              <div
                className={`aspect-[91/115] overflow-hidden rounded-2xl border border-white/10 bg-cover bg-center bg-no-repeat`}
                style={{ backgroundImage: `url(${category.image})` }}
              >
                <div className='h-full w-full bg-linear-to-b from-white from-0% via-white/35 via-20% to-white/0 to-40%'>
                  <div className='p-4'>
                    <h1 className='font-cygre-semibold text-lg leading-[1.2] text-black duration-300 group-hover:translate-y-3 lg:text-xl xl:text-2xl 2xl:text-[28px]'>
                      {category.name}
                    </h1>
                  </div>
                </div>
              </div>
            </Link>
          </CarouselItem>
        ))}
      </CarouselContent>
      <CarouselNext className='right-10 aspect-square h-auto w-10 cursor-pointer border border-[#ffdd005d] bg-transparent bg-linear-to-b from-[#d3b700be] from-0% to-[#c5ab004b] to-100% text-white backdrop-blur-lg lg:w-16' />
    </Carousel>
  )
}
