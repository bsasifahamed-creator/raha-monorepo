import partner from '@/api/partner'
import category from '@/api/category'
import PartnerGrid from '../our-partners/PartnerGrid'
import PartnerSearchFilter from './PartnerSearchFilter'
import { makeServerSideGeneralGETCall } from '@/helpers/api/api-call-handlers-server'

export default async function MemberPartnerListingSection({
  searchParams,
  planId
}) {
  const categorySlug = searchParams?.category || 'all'
  const searchText = searchParams?.search || ''

  const { responseData: partnerList } = await makeServerSideGeneralGETCall({
    urlPath: partner.list,
    reqBody: {
      limit: 12,
      searchText,
      planId,
      ...(categorySlug && categorySlug !== 'all' ? { slug: categorySlug } : {})
    },
    skipFlag: !planId
  })

  const { data: partnersList, totalCount } = partnerList || {}

  if (totalCount === 0 && categorySlug === 'all' && searchText === '')
    return null

  const { responseData: categoryList } = await makeServerSideGeneralGETCall({
    urlPath: category.listGeneral
  })

  return (
    <section className='container' id='partners'>
      <div className='flex flex-col gap-4'>
        <div className='grid grid-cols-12 gap-4'>
          <div className='col-span-12 lg:col-span-5'>
            <div className='flex flex-col gap-1'>
              <h4 className='font-cygre-medium text-2xl leading-[1.2] text-white'>
                Partners near you
              </h4>
              <p className='font-cygre-medium text-base leading-[1.2] text-[#9C9C9C]'>
                Search providers and get directions instantly.
              </p>
            </div>
          </div>

          <PartnerSearchFilter categories={categoryList?.data} />
        </div>
        <PartnerGrid partners={partnersList} />
      </div>
    </section>
  )
}
