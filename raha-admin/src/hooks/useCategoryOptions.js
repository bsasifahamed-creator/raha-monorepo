import category from '@/api/category'
import { useProfileGETFetch } from '@/hooks/useFetch'

export default function useCategoryOptions({ requestBody = {} } = {}) {
  const [categoryOptionsLoading, categoryOptions] = useProfileGETFetch({
    endpointURL: category.list_general,
    requestBody,
    formatResponseCallback: ({ data }) =>
      data?.map((cat) => ({
        label: cat.name,
        value: cat._id,
        plans: cat.plans
      }))
  })

  return { categoryOptionsLoading, categoryOptions }
}
