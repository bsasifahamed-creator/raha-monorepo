import LogoutModalSection from './LogoutModalSection'

export default function DashboardHeaderSection({
  title,
  description,
  children
}) {
  return (
    <section className='container'>
      <div className='grid grid-cols-12 items-center gap-4'>
        <div className='col-span-12 lg:col-span-6'>
          <div className='flex flex-col gap-2'>
            <h1 className='font-cygre-medium text-2xl leading-[1.2] text-white lg:text-3xl 2xl:text-4xl'>
              {title}
            </h1>
            <p className='font-cygre-medium text-[13px] leading-[1.2] text-[#9C9C9C] lg:text-sm 2xl:text-base'>
              {description}
            </p>
          </div>
        </div>
        <div className='col-span-12 lg:col-span-6'>
          <div className='transparent-scrollbar flex w-full overflow-y-auto'>
            <div className='flex max-w-full items-center gap-2 lg:ml-auto'>
              {children}
              <LogoutModalSection />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
