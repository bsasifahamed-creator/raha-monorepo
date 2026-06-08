'use client'

import { getAuthHeaders } from '../auth/get-auth-headers-client'
import { makeReadyToUseCustomAPICallHandlers } from './make-api-call-handlers'

const makeGeneralApiCall = makeReadyToUseCustomAPICallHandlers({
  isPublic: true,
  getAuthHeaders
})
const makeProfileApiCall = makeReadyToUseCustomAPICallHandlers({
  isPublic: false,
  getAuthHeaders
})

export const makeGeneralGETCall = makeGeneralApiCall('GET')
export const makeGeneralPOSTCall = makeGeneralApiCall('POST')

export const makeProfileGETCall = makeProfileApiCall('GET')
export const makeProfilePOSTCall = makeProfileApiCall('POST')
