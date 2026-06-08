import auth from '@/api/auth'
import { store } from '@/store'
import { clearUser } from '@/store/slices/userSlice'
import { removeAccessTokenOnApp } from './auth-cookie'
import { makeProfilePOSTCall } from '../APICallHandlers'

export const logoutUser = (invalidToken = true) => {
  const clearSession = () => {
    removeAccessTokenOnApp()
    store.dispatch(clearUser())
    if (typeof window !== 'undefined') {
      window.location.replace('/login')
    }
  }

  if (invalidToken) {
    clearSession()
  } else {
    return makeProfilePOSTCall({
      urlPath: auth.logout,
      finalCallBack: () => {
        clearSession()
      }
    })
  }
}
