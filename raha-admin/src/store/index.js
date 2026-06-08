import { configureStore } from '@reduxjs/toolkit'

import appReducer from './slices/appSlice'
import userReducer from './slices/userSlice'
import toastReducer from './slices/toastSlice'
import countReducer from './slices/countReducer'

export const store = configureStore({
  reducer: {
    toast: toastReducer,
    user: userReducer,
    counts: countReducer,
    app: appReducer
  },
  devTools: process.env.NODE_ENV === 'development'
})
