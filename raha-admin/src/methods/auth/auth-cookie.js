import Cookies from 'js-cookie'
import { accessTokenKey } from '@/constants/constants'

export const getAccessToken = () => Cookies.get(accessTokenKey)

export const setAccessTokenOnApp = (token) => {
  return Cookies.set(accessTokenKey, token, {
    expires: 60 * 60 * 24 * 10
  })
}

export const removeAccessTokenOnApp = () => {
  return Cookies.remove(accessTokenKey)
}
