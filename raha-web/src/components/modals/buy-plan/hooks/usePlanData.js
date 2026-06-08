import { toast } from 'sonner'

import plan from '@/api/plan'
import { useGeneralGETFetch } from '@/hooks/useFetch'

export const usePlanData = ({
  planId,
  currentStepIndex,
  selectedPlan,
  setSelectedPlan,
  isModalOpen,
  isMember
}) => {
  const { data: planDetail } = useGeneralGETFetch({
    endpointURL: plan.detail,
    requestBody:
      planId && currentStepIndex === 0 && selectedPlan === 1
        ? { planId }
        : { tier: selectedPlan },
    skipFlag: !isModalOpen,
    refetchFlags: [selectedPlan],
    successCallBack: ({ data }) => {
      if (!isMember) {
        setSelectedPlan(data?.tier)
      }
    },
    errorCallBack: (error) =>
      toast.error(error?.message || 'Something went wrong')
  })

  return planDetail?.data
}
