import axios from 'axios'
import { redirect } from 'next/navigation'

import { failedToast } from './toastHelper'
import { logoutUser } from './auth/logout_user'
import buildQueryParams from '@/utils/stringUtils'
import apiErrorMessages, { ErrorCodes } from './api-error-messages'

const bodyKey = {
  GET: 'params',
  POST: 'data'
}

const ongoingRequests = {}
let unauthorizedAttempts = 0
const maxUnauthorizedAttemptsAllowed = 3

const makeAPICall = async ({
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
      if (ongoingRequests[apiURL]) {
        ongoingRequests[apiURL].abort('Same Request Found')
      }
      ongoingRequests[apiURL] = abortController
    }
    let apiResponse
    if (reqMethod === 'GET') {
      apiResponse = await fetch(apiURL + buildQueryParams(reqBody), {
        headers: { ...reqHeaders },
        method: reqMethod,
        signal: abortController.signal
      })
      response.responseData = await apiResponse.json()
      response.isSuccess = apiResponse.ok
    } else {
      apiResponse = await axios({
        url: apiURL,
        method: reqMethod,
        headers: { ...reqHeaders },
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
      successCallBack.bind(response.responseData)(response.responseData)
    } else {
      throw {
        response: {
          status: response.statusCode,
          data: response.responseData
        }
      }
    }
  } catch (error) {
    if (!error?.response?.status) throw error
    if (error?.code !== 'ERR_CANCELED') {
      if (error?.response?.status === ErrorCodes.unauthorized) {
        if (abortSameRequestFound) {
          delete ongoingRequests[apiURL]
        }

        if (unauthorizedAttempts === 0) {
          failedToast('Unauthorized Attempt')
        }
        unauthorizedAttempts++
        if (unauthorizedAttempts > maxUnauthorizedAttemptsAllowed) {
          logoutUser()
        }
      } else if (error?.response?.status === ErrorCodes.forbidden) {
        // redirect('/forbidden')
      } else {
        response.isFailed = true
        response.statusCode = error?.response?.status
        response.responseData = error?.response?.data
        errorCallBack(
          response?.responseData,
          apiErrorMessages[response?.statusCode]
        )
      }
    }
  } finally {
    if (abortSameRequestFound) {
      delete ongoingRequests[apiURL]
    }
    finalCallBack(apiURL)
  }
  return response
}

export default makeAPICall
