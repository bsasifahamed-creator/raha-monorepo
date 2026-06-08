import Image from 'next/image'
import BannerHeading from '../core/BannerHeading'

export default function HomeBanner() {
  return (
    <section className='relative min-h-svh w-full'>
      <div className='absolute top-0 left-0 -z-1 h-full w-full'>
        <div className="absolute top-0 left-0 h-full w-full bg-[#00000087] bg-[url('/assets/images/h-banner-texture.webp')] bg-cover bg-center backdrop-blur-[1.5px]"></div>
        <video
          autoPlay
          muted
          loop
          playsInline
          preload='auto'
          className='h-full w-full object-cover'
        >
          <source src='/assets/video/banner-video.mp4' type='video/mp4' />
        </video>
      </div>
      <div className='flex min-h-svh w-full items-center justify-center'>
        <div className='container'>
          <div className='mt-10 flex flex-col items-center gap-6 py-[106px]'>
            <div className='flex flex-col items-center gap-4'>
              <div className='group p-3 lg:p-5 rounded-xl flex justify-center items-center bg-[linear-gradient(180deg,#5521C0_0%,#A90DC3_100%)] w-[150px] lg:w-[180px] 2xl:w-[200px] max-h-[120px] overflow-hidden'>
                <Image
                  src='/assets/logos/Raha-home-banner-logo.png'
                  alt='logo'
                  width={1000}
                  height={1000}
                  className='w-full h-auto max-h-full duration-300 group-hover:scale-110 group-hover:rotate-3 '
                />
              </div>
              <BannerHeading className='text-center'>
                Every Facet of life <br></br> Intelligent, Integrated, Indulgent
              </BannerHeading>
            </div>
            <p className='font-cygre-book text-center text-base text-white/54 md:w-8/12 md:text-[18px] lg:w-7/12 xl:text-xl'>
              Unlock exclusive discounts and privileges across health, wellness,
              dining, beauty, and lifestyle — all in one powerful card.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
