import { makeAPICall } from './make-api-call'

export const makeReadyToUseCustomAPICallHandlers = ({
  isPublic,
  getAuthHeaders = async () => {}
}) => {
  const baseApiUrl = process.env.NEXT_PUBLIC_API_URL
  const endpointBase = isPublic ? '/general' : '/profile'

  return (reqMethod) => {
    return async ({
      urlPath = '',
      reqBody = {},
      skipFlag = false,
      controller,
      additionalReqHeaders = {},
      successCallBack = () => {},
      errorCallBack = () => {},
      finalCallBack = () => {},
      abortSameRequestFound,
      urlPrefix = '/customer'
    }) => {
      if (skipFlag) return { responseData: { data: [], totalCount: 0 } }

      const authHeaders = await getAuthHeaders(isPublic)

      return makeAPICall({
        reqMethod,
        apiURL: urlPath
          ? baseApiUrl + urlPrefix + endpointBase + urlPath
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
