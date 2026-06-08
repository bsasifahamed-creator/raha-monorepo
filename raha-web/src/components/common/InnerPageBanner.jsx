import BannerBadge from '../core/BannerBadge'
import BannerHeading from '../core/BannerHeading'
export default function InnerPageBanner({
  badgeText,
  heading,
  description,
  backgroundImage
}) {
  return (
    <section
      className='border-b border-white/10 bg-cover bg-no-repeat transition-all duration-300 bg-right'
      style={{
        backgroundImage: `url(${backgroundImage})`
      }}
    >
      <div className='w-full h-full bg-black/70 lg:bg-transparent'>
        <div className='container'>
          <div className='inner-page-banner flex items-center'>
            <div className='flex flex-col items-start gap-4 sm:gap-6 md:gap-12 lg:gap-28'>
              <div className='flex flex-col items-start gap-4'>
                <BannerBadge text={badgeText} />
                <BannerHeading className='md:w-8/12 lg:w-9/12 xl:w-8/12'>
                  {heading}
                </BannerHeading>
              </div>

              <p className='font-cygre-book text-sm text-white/50 md:w-6/12 md:text-base xl:text-lg 2xl:text-xl'>
                {description}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
