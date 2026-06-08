'use client'

import { useEffect, useState } from 'react'

import auth from '@/api/auth'
import { loginUser } from '@/helpers/login-user'
import LayoutLoader from '../loaders/LayoutLoader'
import { addAppConfig } from '@/helpers/app-config'
import { logoutUser } from '@/methods/auth/logout_user'
import { getAccessToken } from '@/methods/auth/auth-cookie'
import { makeProfileGETCall } from '@/methods/APICallHandlers'

const AppInitializer = ({ children }) => {
  const [initLoading, setInitLoading] = useState(false)

  useEffect(() => {
    const checkAuth = async () => {
      const accessToken = getAccessToken()
      if (!accessToken) {
        logoutUser()
        setInitLoading(false)
        return
      }

      await makeProfileGETCall({
        urlPath: auth.checkAuth,
        successCallBack: async (res) => {
          loginUser(res?.user)
        },
        finalCallBack: () => {
          setInitLoading(false)
        }
      })

      await makeProfileGETCall({
        urlPath: auth.getConfigData,
        successCallBack: ({ data }) => {
          addAppConfig(data)
        }
      })
    }

    checkAuth()
  }, [])

  return initLoading ? <LayoutLoader /> : children
}

export default AppInitializer
