import {
  makeGeneralGETCall,
  makeGeneralPOSTCall,
  makeProfileGETCall,
  makeProfilePOSTCall
} from '@/methods/APICallHandlers'

import { useDebugValue, useEffect, useMemo, useRef, useState } from 'react'

const useFetch = ({
  initialResponseValue = {},
  urlPath = '',
  requestBody = {},
  mixedWithLoggedInUser,
  skipFlag = false,
  refetchFlags = [],
  debounceCall = true,
  debounceMs = 300,
  fireAPICallHandle = () => {},
  successCallBack = (incomingResponseData = null) => {},
  errorCallBack = (occurredError = null) => {},
  finalCallBack = () => {},
  formatResponseCallback = (res) => res,
  abortSameRequestFound,
  totalCountKey ,
}) => {
  useDebugValue('Fetch Hook')
  const [isLoading, setLoading] = useState(!skipFlag)
  const [isError, updateErrorStatus] = useState(false)
  const [responseData, setResponseData] = useState(initialResponseValue)
  const [totalCount, setTotalCount] = useState(0)
  // const debounceRef = debounceCall ? useRef() : undefined;
  const debounceRef = useRef(undefined)
  const [refetchTrigger, updateRefetchTrigger] = useState(0)
  const abortController = useMemo(() => new AbortController(), [refetchTrigger])

  useEffect(() => {
    if (!skipFlag) {
      setLoading(true)
      const apiParams = {
        urlPath,
        mixedWithLoggedInUser,
        reqBody: requestBody,
        successCallBack,
        errorCallBack,
        abortController,
        finalCallBack,
        abortSameRequestFound
      }
      const callAPI = () =>
        fireAPICallHandle(apiParams).then(({ responseData, isFailed }) => {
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

  return [
    isLoading,
    responseData,
    isError,
    triggerRefetch,
    revertToInitialResponse,
    refetchTrigger === 0,
    totalCount,
    setTotalCount
  ]
}

const makeFetchHook = (fireAPICallHandle) => {
  return ({
    endpointURL,
    requestBody = {},
    mixedWithLoggedInUser,
    skipFlag = false,
    initialResponseValue = null,
    refetchFlags = [],
    debounceCall = true,
    successCallBack = () => {},
    errorCallBack = () => {},
    finalCallBack = () => {},
    formatResponseCallback = (res) => res,
    abortSameRequestFound,
    totalCountKey = 'totalCount'
  }) => {
    return useFetch({
      fireAPICallHandle,
      urlPath: endpointURL,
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
}

export default useFetch

export const useGeneralGETFetch = makeFetchHook(makeGeneralGETCall)
export const useProfileGETFetch = makeFetchHook(makeProfileGETCall)

export const useGeneralPOSTFetch = makeFetchHook(makeGeneralPOSTCall)
export const useProfilePOSTFetch = makeFetchHook(makeProfilePOSTCall)
