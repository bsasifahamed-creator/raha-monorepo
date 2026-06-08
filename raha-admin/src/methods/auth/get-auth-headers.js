import { getAccessToken } from './auth-cookie'

const getAuthHeaders = (isPublic = false, accessToken) => {
  return isPublic
    ? {
        [process.env
          .NEXT_PUBLIC_TOKEN_VALID_KEY]: `Bearer ${process.env.NEXT_PUBLIC_LOGIN_TOKEN}`
      }
    : {
        [process.env.NEXT_PUBLIC_ACCESS_TOKEN_KEY]: `Bearer ${
          accessToken || getAccessToken()
        }`
      }
}

export default getAuthHeaders
