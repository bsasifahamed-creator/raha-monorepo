import { store } from '@/store'
import { addToast } from '@/store/slices/toastSlice'

export const successToast = (message, props = {}) => {
  store.dispatch(
    addToast({ title: 'Success', message, ...props, type: 'success' })
  )
}

export const failedToast = (message, props = {}) => {
  store.dispatch(
    addToast({ title: 'Failed', message, ...props, type: 'error' })
  )
}

