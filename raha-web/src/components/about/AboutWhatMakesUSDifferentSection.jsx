import Image from 'next/image'
import SectionHeading from '../core/SectionHeading'
import ListTwoLine from '../core/ListTwoLine'
import FadeUpSection from '../core/FadeUpAnimation'

export default function AboutWhatMakesUsDifferentSection() {
  const featureList = [
    {
      title: 'Instant Digital Access',
      description:
        'Get your card instantly after purchase — no waiting, no paperwork.'
    },
    {
      title: 'Widespread Coverage',
      description:
        'Hospitals, clinics, pharmacies, and wellness centers across the UAE.'
    },
    {
      title: 'Transparent Benefits',
      description: 'Clear pricing, and no hidden fees.'
    }
  ]

  return (
    <section className="px-2">
      <div className="bg-[url('/assets/images/about/about-what-makes-us-different-bg.webp')] bg-center bg-cover bg-no-repeat border border-white/15 rounded-3xl">
        <div className="container">
          <div className="flex flex-col gap-8 mt-6 lg:mt-16 xl:mt-20">
            <FadeUpSection>
              <SectionHeading>What Makes Us Different</SectionHeading>
            </FadeUpSection>
            <div className="grid grid-cols-12 gap-4 md:gap-x-8 md:items-center">
              <div className="col-span-12 sm:col-span-6 order-1 sm:order-none">
                <FadeUpSection className="w-full h-full">
                  <div className="flex w-full h-full">
                    <Image
                      src="/assets/images/about/about-what-makes-us-different-img.webp"
                      width={1500}
                      height={1500}
                      alt="What Makes Us Different"
                      className="w-full h-auto mt-auto"
                    />
                  </div>
                </FadeUpSection>
              </div>
              <div className="col-span-12 sm:col-span-6">
                <div className="h-full w-full">
                  <div className="flex flex-col gap-4 md:gap-7 xl:gap-9 items-start pb-6 md:pb-0">
                    {featureList.map(({ title, description }, index) => (
                      <FadeUpSection key={index}>
                        <ListTwoLine title={title} description={description} />
                      </FadeUpSection>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
