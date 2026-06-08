import { getAuthHeaders } from '../auth/get-auth-headers-server'
import { makeReadyToUseCustomAPICallHandlers } from './make-api-call-handlers'

const makeGeneralApiCall = makeReadyToUseCustomAPICallHandlers({
  isPublic: true,
  getAuthHeaders
})

const makeProfileApiCall = makeReadyToUseCustomAPICallHandlers({
  isPublic: false,
  getAuthHeaders
})

export const makeServerSideGeneralGETCall = makeGeneralApiCall('GET')
export const makeServerSideGeneralPOSTCall = makeGeneralApiCall('POST')

export const makeServerSideProfileGETCall = makeProfileApiCall('GET')
export const makeServerSideProfilePOSTCall = makeProfileApiCall('POST')
