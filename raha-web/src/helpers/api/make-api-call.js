import axios from 'axios'
import { redirect } from 'next/navigation'
import buildQueryParams from '@/utils/string-utils'
import apiErrorMessages, { ERROR_CODES } from '@/constants/api-error-messages'

const bodyKey = {
  GET: 'params',
  POST: 'data'
}

const ongoingRequests = {}

export const makeAPICall = async ({
  apiURL = '',
  reqMethod = null,
  reqBody = {},
  reqHeaders = {},
  abortController = new AbortController(),
  successCallBack = (responseData) => {},
  errorCallBack = (responseData, statusCodeMessage) => {},
  finalCallBack = (fullApiURL) => {},
  abortSameRequestFound = true
}) => {
  const response = {
    responseData: null,
    isSuccess: false,
    isFailed: false,
    headers: null,
    statusCode: null
  }

  try {
    if (abortSameRequestFound) {
      ongoingRequests[apiURL]?.abort('Duplicate request canceled')
      ongoingRequests[apiURL] = abortController
    }

    let apiResponse
    if (reqMethod === 'GET') {
      apiResponse = await fetch(apiURL + buildQueryParams(reqBody), {
        headers: { ...reqHeaders },
        method: reqMethod,
        signal: abortController.signal
      })
      const contentType = apiResponse.headers.get('content-type')
      if (contentType && contentType.includes('application/json')) {
        response.responseData = await apiResponse.json()
      } else {
        const text = await apiResponse.text()
        response.responseData = { message: 'Non-JSON response', detail: text }
      }
      response.isSuccess = apiResponse.ok
    } else {
      apiResponse = await axios({
        url: apiURL,
        method: reqMethod,
        headers: reqHeaders,
        [bodyKey[reqMethod]]: reqBody,
        signal: abortController.signal
      })
      response.responseData = apiResponse.data
      response.isSuccess =
        apiResponse.status === 200 || apiResponse.status === 201
    }

    response.statusCode = apiResponse.status

    response.headers = apiResponse.headers

    if (response.isSuccess) {
      successCallBack?.(response.responseData)
    } else {
      throw {
        response: { status: response.statusCode, data: response.responseData }
      }
    }
  } catch (error) {
    const status = error?.response?.status
    if (!status) throw error
    if (status === ERROR_CODES.UNAUTHORIZED) {
      if (abortSameRequestFound) delete ongoingRequests[apiURL]
      // if (typeof window !== 'undefined') {
      //   window.location.href = '/'
      // }
    } else if (status === ERROR_CODES.FORBIDDEN) {
      redirect('/forbidden')
    } else {
      response.isFailed = true
      response.statusCode = status
      response.responseData = error?.response?.data
      errorCallBack(
        response.responseData,
        apiErrorMessages[response.statusCode]
      )
    }
  } finally {
    if (abortSameRequestFound) delete ongoingRequests[apiURL]
    finalCallBack?.(apiURL)
  }
  return response
}
