import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  permissionModules: [],
  baseURLs: {},
  plans: []
}

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setAppConfig: (state, action) => {
      Object.entries(action.payload).forEach(([key, value]) => {
        if (key in state) {
          state[key] = value
        }
      })
    }
  }
})

export const { setAppConfig } = appSlice.actions

export default appSlice.reducer
