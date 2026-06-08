import { createSlice } from '@reduxjs/toolkit'
import { removeAccessTokenOnApp } from '@/helpers/auth/get-auth-headers-client'

const initialState = {
  user: {},
  isLoggedIn: false
}

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    loginUser: (state, action) => {
      state.isLoggedIn = true
      state.user = {
        fullName: action.payload?.user?.fullName,
        phoneNumber: action.payload?.user?.phoneNumber,
        email: action.payload?.user?.email
      }
    },
    logoutUser: () => {
      removeAccessTokenOnApp()
      return initialState
    }
  }
})

export const { loginUser, logoutUser } = userSlice.actions

export default userSlice.reducer
