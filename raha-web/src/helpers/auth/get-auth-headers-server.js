import { cookies } from 'next/headers'
import { accessTokenKey } from '@/constants/api-constants'

const getAccessToken = async () => {
  const cookieStore = await cookies()
  return cookieStore.get(accessTokenKey)?.value
}

export const getAuthHeaders = async (isPublic = false, accessToken) => {
  return isPublic
    ? {
        [process.env.NEXT_PUBLIC_TOKEN_VALID_KEY]:
          `Bearer ${process.env.NEXT_PUBLIC_LOGIN_TOKEN}`
      }
    : {
        [process.env.NEXT_PUBLIC_ACCESS_TOKEN_KEY]: `Bearer ${
          accessToken || (await getAccessToken())
        }`
      }
}
