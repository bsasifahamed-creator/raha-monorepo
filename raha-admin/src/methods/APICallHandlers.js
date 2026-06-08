import makeAPICall from './makeAPICall'
import apiConfigs from '@/utils/api-configs'
import getAuthHeaders from './auth/get-auth-headers'
import endpointPrefixes from '@/api/endpointPrefixes'

const makeReadyToUseCustomAPICallHandlers = (isPublic = false) => {
  const endpointPrefix = endpointPrefixes[isPublic ? 'general' : 'profile']
  const apiBaseURL = apiConfigs.API_BASE_PATH + endpointPrefix

  return (reqMethod) => {
    return async ({
      urlPath = '',
      reqBody = {},
      controller,
      additionalReqHeaders = {},
      successCallBack = () => {},
      errorCallBack = () => {},
      finalCallBack = () => {},
      abortSameRequestFound,
      addUrlPrefix = true
    }) => {
      const authHeaders = getAuthHeaders(isPublic)
      return makeAPICall({
        reqMethod,
        apiURL: urlPath
          ? addUrlPrefix
            ? apiBaseURL + '/' + urlPath
            : apiBaseURL + urlPath
          : undefined,
        reqBody,
        reqHeaders: { ...additionalReqHeaders, ...authHeaders },
        successCallBack,
        abortController: controller,
        errorCallBack,
        finalCallBack,
        abortSameRequestFound
      })
    }
  }
}

const makeGeneralAPICall = makeReadyToUseCustomAPICallHandlers(true)
const makeProfileAPICall = makeReadyToUseCustomAPICallHandlers(false)

// these are for components.
// only use these for component api calls (on demand calls only)

export const makeGeneralGETCall = makeGeneralAPICall('GET')
export const makeGeneralPOSTCall = makeGeneralAPICall('POST')

export const makeProfileGETCall = makeProfileAPICall('GET')
export const makeProfilePOSTCall = makeProfileAPICall('POST')
export const makeProfileDELETECall = makeProfileAPICall('DELETE')
