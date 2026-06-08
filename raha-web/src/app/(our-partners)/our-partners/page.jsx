import category from '@/api/category'
import CTABanner from '@/components/common/CTABanner'
import PartnerList from '@/components/our-partners/PartnerList'
import CategoryTabs from '@/components/our-partners/CategoryTabs'
import PartnersBanner from '@/components/our-partners/PartnersBanner'
import { makeServerSideGeneralGETCall } from '@/helpers/api/api-call-handlers-server'

export default async function OurPartners({ searchParams }) {
  const searchText = (await searchParams?.search) || ''
  const categorySlug = (await searchParams?.category) || 'all'

  const { responseData } = await makeServerSideGeneralGETCall({
    urlPath: category.listGeneral,
    abortSameRequestFound: false
  })

  return (
    <div className='section-layout-gap'>
      <PartnersBanner />
      <section>
        <CategoryTabs
          categories={responseData?.data || []}
          activeCategory={categorySlug}
        />
        <PartnerList categorySlug={categorySlug} searchText={searchText} />
      </section>
      <CTABanner />
    </div>
  )
}
