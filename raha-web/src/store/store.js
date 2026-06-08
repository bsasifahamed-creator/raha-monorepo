import { configureStore } from '@reduxjs/toolkit'

import appReducer from './slices/appSlice'
import userReducer from './slices/userSlice'

export const store = configureStore({
  reducer: {
    app: appReducer,
    user: userReducer
  },
  devTools: process.env.NODE_ENV === 'development'
})
