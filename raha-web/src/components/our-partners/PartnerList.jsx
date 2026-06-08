import { Tabs } from '../ui/tabs'
import partner from '@/api/partner'
import PartnerGrid from './PartnerGrid'
import FadeUpSection from '../core/FadeUpAnimation'
import { makeServerSideGeneralGETCall } from '@/helpers/api/api-call-handlers-server'

export default async function PartnerList({ categorySlug, searchText }) {
  const { responseData } = await makeServerSideGeneralGETCall({
    urlPath: partner.list,
    reqBody: {
      searchText,
      limit: Number.MAX_SAFE_INTEGER,
      ...(categorySlug && categorySlug !== 'all' ? { slug: categorySlug } : {})
    },
    abortSameRequestFound: false
  })

  const { data: partnersList, totalCount } = responseData || {}

  return (
    <div className='container'>
      <Tabs
        defaultValue='All'
        className='mt-6 flex flex-col items-start md:gap-4 lg:gap-6'
      >
        {/* Partner count (dynamic) */}
        <FadeUpSection>
          <h2 className='font-cygre-medium text-base text-white lg:text-lg xl:text-xl 2xl:text-2xl'>
            {totalCount === 0
              ? 'No partners found'
              : `Showing ${totalCount} ${totalCount === 1 ? 'partner' : 'partners'}`}
          </h2>
        </FadeUpSection>

        <PartnerGrid partners={partnersList} />
      </Tabs>
    </div>
  )
}
