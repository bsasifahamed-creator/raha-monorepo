import { generateUUID } from '@/utils/stringUtils'

const { createSlice } = require('@reduxjs/toolkit')

/**
 * @typedef {Object} Toast
 * @property {string} id - Unique toast ID
 * @property {string} title - Title to show
 * @property {string} message - Message to show
 * @property {number} duration - duration of toast to show in ms
 * @property {boolean} haveClose - whether toast have close button
 * @property {'success' | 'error'} type - Type of toast
 */

/**
 * @type {{ toasts: Toast[] }}
 */
const initialState = {
  toasts: []
}

const toastSlice = createSlice({
  name: 'toast',
  initialState,
  reducers: {
    /**
     * @param {import('@reduxjs/toolkit').Draft<{ toasts: Toast[] }>} state
     * @param {{ payload: Omit<Toast, 'id'> & { id?: string } }} action
     */
    addToast: (state, action) => {
      const id = generateUUID()
      state.toasts.push({
        duration: 3000,
        haveClose: true,
        stayOnHover: true,
        ...action.payload,
        id
      })
    },
    /**
     * @param {import('@reduxjs/toolkit').Draft<{ toasts: Toast[] }>} state
     * @param {{ payload: string }} action
     */
    removeToast: (state, action) => {
      state.toasts = state.toasts.filter((toast) => toast.id !== action.payload)
    }
  }
})

export const { addToast, removeToast } = toastSlice.actions
export default toastSlice.reducer
