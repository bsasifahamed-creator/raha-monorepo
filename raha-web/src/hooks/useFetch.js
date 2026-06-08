const { useState, useRef, useMemo, useEffect } = require('react')

import {
  makeGeneralGETCall,
  makeGeneralPOSTCall,
  makeProfileGETCall,
  makeProfilePOSTCall
} from '@/helpers/api/api-call-handlers-client'

const useFetch = ({
  initialResponseValue = { data: [], totalCount: 0 },
  urlPath = '',
  urlPrefix = '/customer',
  requestBody = {},
  skipFlag = false,
  refetchFlags = [],
  debounceCall = true,
  debounceMs = 300,
  apiHandle = () => {},
  successCallBack = (incomingResponseData = null) => {},
  errorCallBack = (occurredError = null) => {},
  finalCallBack = () => {},
  formatResponseCallback = (res) => res,
  abortSameRequestFound,
  totalCountKey
}) => {
  const [isLoading, setLoading] = useState(!skipFlag)
  const [isError, updateErrorStatus] = useState(false)
  const [responseData, setResponseData] = useState(initialResponseValue)
  const [totalCount, setTotalCount] = useState(0)

  const debounceRef = useRef(undefined)
  const [refetchTrigger, updateRefetchTrigger] = useState(0)
  const abortController = useMemo(() => new AbortController(), [refetchTrigger])

  useEffect(() => {
    if (!skipFlag) {
      setLoading(true)
      const apiParams = {
        urlPath,
        urlPrefix,
        reqBody: requestBody,
        successCallBack,
        errorCallBack,
        abortController,
        finalCallBack,
        abortSameRequestFound
      }
      const callAPI = () =>
        apiHandle(apiParams).then(({ responseData, isFailed }) => {
          setLoading(false)
          setResponseData(formatResponseCallback(responseData))
          setTotalCount(responseData?.[totalCountKey] || 0)
          updateErrorStatus(isFailed)
        })
      if (debounceCall) {
        if (debounceRef?.current) {
          clearTimeout(debounceRef?.current)
        }
        debounceRef.current = setTimeout(callAPI, debounceMs)
        return undefined
      }
      callAPI()
      return () => {
        if (debounceRef?.current) {
          return clearTimeout(debounceRef?.current)
        }
        return abortController.abort()
      }
    }
  }, [skipFlag, refetchTrigger, ...refetchFlags])

  // this callback can be used to trigger refetch on network request
  const triggerRefetch = () =>
    updateRefetchTrigger((preTrigger) => preTrigger + 1)
  const revertToInitialResponse = () =>
    setResponseData(() => initialResponseValue)

  return {
    isLoading,
    data: responseData,
    isError,
    triggerRefetch,
    revertToInitialResponse,
    isInitialFetch: refetchTrigger === 0,
    totalCount,
    setTotalCount
  }
}

const makeFetchHook = (apiHandle) => {
  return ({
    endpointURL,
    urlPrefix = '/customer',
    requestBody = {},
    mixedWithLoggedInUser,
    skipFlag = false,
    initialResponseValue,
    refetchFlags = [],
    debounceCall = true,
    successCallBack = () => {},
    errorCallBack = () => {},
    finalCallBack = () => {},
    formatResponseCallback = (res) => res,
    abortSameRequestFound,
    totalCountKey = 'totalCount'
  }) =>
    useFetch({
      apiHandle,
      urlPath: endpointURL,
      urlPrefix,
      mixedWithLoggedInUser,
      requestBody,
      debounceCall,
      skipFlag,
      refetchFlags,
      initialResponseValue,
      successCallBack,
      errorCallBack,
      finalCallBack,
      abortSameRequestFound,
      formatResponseCallback,
      totalCountKey
    })
}

export default useFetch

export const useGeneralGETFetch = makeFetchHook(makeGeneralGETCall)
export const useProfileGETFetch = makeFetchHook(makeProfileGETCall)

export const useGeneralPOSTFetch = makeFetchHook(makeGeneralPOSTCall)
export const useProfilePOSTFetch = makeFetchHook(makeProfilePOSTCall)
