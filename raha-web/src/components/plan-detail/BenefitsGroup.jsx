import { twMerge } from 'tailwind-merge'
import ListTwoLine from '../core/ListTwoLine'
import FadeUpSection from '../core/FadeUpAnimation'

export default function BenefitsGroup({
  category = '',
  benefits = [],
  className = '',
  gridSpanClassName = ''
}) {
  if (benefits.length <= 0) return null
  return (
    <div className={twMerge('flex flex-col gap-2', className)}>
      <h3 className='font-cygre-medium text-xl text-white'>{category}</h3>
      <div className='grid grid-cols-12 gap-3'>
        {benefits.map((item, index) => (
          <div
            key={index}
            className={twMerge(
              'col-span-12 sm:col-span-6 lg:col-span-4',
              gridSpanClassName
            )}
          >
            <FadeUpSection className='h-full'>
              <div className='h-full rounded-2xl border border-white/10 bg-linear-to-b from-white/5 from-0% to-white/10 to-100% p-4 xl:p-5'>
                <ListTwoLine title={item.name} description={item.description} />
              </div>
            </FadeUpSection>
          </div>
        ))}
      </div>
    </div>
  )
}
