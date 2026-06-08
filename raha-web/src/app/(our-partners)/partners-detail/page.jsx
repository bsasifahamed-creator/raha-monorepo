import DOMPurify from 'isomorphic-dompurify'
import partner from '@/api/partner'
import PartnersDetailBanner from '@/components/our-partners/partners-detail/PartnersDetailBanner'
import PartnersPlanDiscountSection from '@/components/our-partners/partners-detail/PartnersPlanDiscountSection'
import { makeServerSideGeneralGETCall } from '@/helpers/api/api-call-handlers-server'

export default async function PartnersDetailPage({ searchParams }) {
  const partnerId = (await searchParams?.id) || ''
  const { responseData } = await makeServerSideGeneralGETCall({
    urlPath: partner.detail,
    reqBody: { id: partnerId }
  })

  const description = responseData?.data?.description || ''
  const sanitizedDescription = DOMPurify.sanitize(description)

  return (
    <div className='section-layout-gap pt-30 lg:pt-40'>
      <PartnersDetailBanner partnerDetails={responseData.data} />
      <div
        className='editor-content font-cygre-medium container text-base text-white'
        dangerouslySetInnerHTML={{ __html: sanitizedDescription }}
      />
      <PartnersPlanDiscountSection partnerDetails={responseData.data} />
    </div>
  )
}
