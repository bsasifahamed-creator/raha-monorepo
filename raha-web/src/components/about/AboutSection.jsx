import Image from 'next/image'
import CountUpNumber from '../core/CountUpNumber'
import FadeUpSection from '../core/FadeUpAnimation'

export default function AboutSection() {
  const stats = [
    { value: 17, suffix: 'k+', label: 'Active Members' },
    { value: 92, suffix: '%', label: 'Customer Satisfaction' },
    { value: 100, suffix: '+', label: 'Partner Facilities' },
    { value: 15, suffix: '+', label: 'Wellness Categories' }
  ]

  return (
    <section>
      <div className="container">
        <div className="grid grid-cols-12 gap-4 items-center">
          <div className="col-span-4">
            <div className="flex flex-col gap-8 xl:gap-12 items-start">
              {stats.map(({ value, suffix, label }, index) => (
                <FadeUpSection key={index}>
                  <div className="flex flex-col items-start gap-1 group">
                    <h2 className="font-cygre-semibold text-2xl md:text-3xl lg:text-[34px] xl:text-4xl 2xl:text-[40px] text-purple-gradient leading-[1.2] group-hover:translate-x-3 duration-300">
                      <CountUpNumber value={value} suffix={suffix} />
                    </h2>
                    <p className="font-cygre-medium text-[13px] sm:text-sm md:text-base lg:text-[17px] xl:text-lg 2xl:text-xl text-[#BFBFBF] leading-[1.2]">
                      {label}
                    </p>
                  </div>
                </FadeUpSection>
              ))}
            </div>
          </div>
          <div className="col-span-8">
            <div className="flex flex-col gap-3">
              <FadeUpSection>
                <p className="font-cygre-medium text-sm sm:text-base lg:text-lg xl:text-xl 2xl:text-2xl text-white leading-[1.2]">
                  we believe that everyone deserves access to quality healthcare
                  and wellness services without financial stress. Our mission is
                  to simplify healthcare savings through smart partnerships and
                  digital innovation.
                </p>
              </FadeUpSection>
              <FadeUpSection>
                <Image
                  src="/assets/images/about/about-section-image.webp"
                  width={2000}
                  height={2000}
                  alt="About Raha"
                  className="w-full h-auto"
                />
              </FadeUpSection>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
