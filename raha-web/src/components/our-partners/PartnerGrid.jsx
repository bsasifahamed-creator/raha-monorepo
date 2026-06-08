import MainButton from '../core/MainButton'
import LocationIcon from '../icons/LocationIcon'
import FadeUpSection from '../core/FadeUpAnimation'
import ImageWithFallback from '../core/image/ImageWithFallback'

export default function PartnerGrid({ partners }) {
  if (!partners || partners?.length === 0) {
    return (
      <FadeUpSection className='flex w-full flex-col items-center justify-center gap-4 py-16 text-center'>
        <ImageWithFallback
          fallback='/assets/images/no-data.png'
          alt='No partners'
          width={200}
          height={200}
          className='h-auto w-[176px]'
        />

        <p className='font-cygre-medium text-lg text-[#B8B8B8] md:text-xl'>
          No partners found
        </p>
      </FadeUpSection>
    )
  }

  return (
    <div className='grid w-full grid-cols-12 gap-2 md:gap-4'>
      {partners?.map((partner, i) => {
        const [lng, lat] = partner?.location?.coordinates || []
        return (
          <div key={i} className='col-span-6 sm:col-span-4 lg:col-span-3'>
            <FadeUpSection className='h-full'>
              <div className='group flex h-full w-full flex-col gap-4 rounded-2xl border border-white/10 bg-linear-to-b from-[#fafafa0a] from-0% to-[#ffffff28] to-100% p-2 md:p-4'>
                <div className='flex flex-col gap-4 md:gap-6'>
                  <div className='aspect-[116/77] w-full overflow-hidden rounded-lg'>
                    <ImageWithFallback
                      src={partner?.image}
                      alt={partner?.name}
                      width={230}
                      height={150}
                      className='h-full w-full object-cover'
                    />
                  </div>
                  <div className='flex flex-col gap-1 duration-300 group-hover:translate-y-1'>
                    <h2 className='font-cygre-semibold text-md leading-[1.2] text-white lg:text-lg 2xl:text-xl'>
                      {partner?.name}
                    </h2>
                    <p className='font-cygre-medium text-xs leading-[1.2] text-[#95E243] xl:text-sm'>
                      {partner?.discount}
                    </p>
                  </div>
                </div>

                <div className='mt-auto flex flex-wrap gap-2'>
                  <MainButton
                    variant='secondary'
                    className='grow py-2 sm:py-3'
                    href={`/partners-detail?id=${partner._id}`}
                  >
                    View
                  </MainButton>
                  <MainButton
                    variant='secondary'
                    className='grow gap-0 px-4 py-2 sm:grow-0 sm:py-3'
                    Icon={LocationIcon}
                    href={
                      lat && lng
                        ? `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`
                        : undefined
                    }
                    target='_blank'
                    rel='noopener noreferrer'
                  />
                </div>
              </div>
            </FadeUpSection>
          </div>
        )
      })}
    </div>
  )
}
