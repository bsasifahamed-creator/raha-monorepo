import { toast } from 'sonner'
import customer from '@/api/customer'
import { USER_ROLE } from '@/constants/app-constants'
import { useProfileGETFetch } from '@/hooks/useFetch'

export const useCustomerData = ({
  shouldFetchCustomer,
  files,
  setFiles,
  memberDetails,
  userRole,
  setMemberDetails
}) => {
  useProfileGETFetch({
    endpointURL: customer.detail,
    requestBody: { phoneNumber: memberDetails.phoneNumber },
    urlPrefix: USER_ROLE[userRole],
    skipFlag: !shouldFetchCustomer,
    refetchFlags: [files.length],
    successCallBack: ({ data }) => {
      setMemberDetails((prev) => ({
        ...prev,
        fullName: data?.fullName || '',
        phoneNumber: data?.phoneNumber || '',
        email: data?.email || '',
        emiratesId: data?.emiratesId || '',
        dateOfBirth: new Date(data?.dateOfBirth) || ''
      }))
      setFiles(data?.documents || [])
    },
    errorCallBack: (error) =>
      toast.error(error?.message || 'Something went wrong')
  })
}
