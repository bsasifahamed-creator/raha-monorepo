import { store } from '@/store'
import { setUser } from '@/store/slices/userSlice'

export const loginUser = (user) => store.dispatch(setUser(user))
