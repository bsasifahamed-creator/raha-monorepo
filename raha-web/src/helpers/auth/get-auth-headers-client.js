import Cookies from 'js-cookie'
import { accessTokenKey, userRoleKey } from '@/constants/api-constants'

const getAccessToken = () => Cookies.get(accessTokenKey)

export const setAccessTokenOnApp = (token, role) => {
  Cookies.set(accessTokenKey, token, {
    expires: 60 * 60 * 24 * 10
  })

  Cookies.set(userRoleKey, role, {
    expires: 60 * 60 * 24 * 10
  })
}

export const removeAccessTokenOnApp = () => {
  Cookies.remove(accessTokenKey)
  Cookies.remove(userRoleKey)
}

export const getAuthHeaders = async (isPublic = false, accessToken) => {
  return isPublic
    ? {
        [process.env.NEXT_PUBLIC_TOKEN_VALID_KEY]:
          `Bearer ${process.env.NEXT_PUBLIC_LOGIN_TOKEN}`
      }
    : {
        [process.env.NEXT_PUBLIC_ACCESS_TOKEN_KEY]: `Bearer ${
          accessToken || getAccessToken()
        }`
      }
}
