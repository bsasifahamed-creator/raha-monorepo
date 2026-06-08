import affiliate_type from '@/api/affiliate_type'
import { useProfileGETFetch } from '@/hooks/useFetch'

export default function useAffiliateTypeOptions() {
  const [AffiliateTypeOptionsLoading, affiliateTypeOptions] =
    useProfileGETFetch({
      endpointURL: affiliate_type.list_general,
      formatResponseCallback: ({ data }) =>
        data?.map((cat) => ({
          label: cat.name,
          value: cat._id
        }))
    })

  return { AffiliateTypeOptionsLoading, affiliateTypeOptions }
}
