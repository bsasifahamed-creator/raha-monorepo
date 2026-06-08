import { store } from '@/store'
import { setAppConfig } from '@/store/slices/appSlice'

export const addAppConfig = (data) => store.dispatch(setAppConfig(data))
