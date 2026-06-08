'use client'

import { useEffect } from 'react'
import { useDispatch } from 'react-redux'
import Cookies from 'js-cookie'

import auth from '@/api/auth'
import { USER_ROLE } from '@/constants/app-constants'
import { setAppConfig } from '@/store/slices/appSlice'
import { loginUser, logoutUser } from '@/store/slices/userSlice'
import { accessTokenKey, userRoleKey } from '@/constants/api-constants'
import { makeProfileGETCall } from '@/helpers/api/api-call-handlers-client'

const AppInitializer = ({ userData }) => {
  const dispatch = useDispatch()

  if (userData) {
    dispatch(loginUser(userData))
  } else {
    useEffect(() => {
      const checkAuth = async () => {
        const userRole = Cookies.get(userRoleKey)

        const accessToken = Cookies.get(accessTokenKey)
        if (accessToken) {
          await makeProfileGETCall({
            urlPath: auth.checkAuth,
            urlPrefix: USER_ROLE[userRole],
            successCallBack: ({ data }) => {
              dispatch(loginUser({ user: data.user }))
            },
            errorCallBack: () => {
              dispatch(logoutUser())
            }
          })

          await makeProfileGETCall({
            urlPath: auth.getConfigData,
            urlPrefix: USER_ROLE[userRole],
            successCallBack: ({ data }) => {
              dispatch(setAppConfig(data))
            }
          })
        }
      }

      checkAuth()
    }, [])
  }
  return <></>
}

export default AppInitializer
