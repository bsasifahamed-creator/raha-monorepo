const { createSlice } = require('@reduxjs/toolkit')

const initialState = {
  // id: null,
  // name: '',
  // email: '',
  // token: '',
  // user_group_id: null,
  // user_group: {
  //   id: null,
  //   name: '',
  //   is_super_user: false
  // },
  // is_logged_in: false,
  // is_super_user: false,
  // permissions: []
}

const countSlice = createSlice({
  name: 'count',
  initialState,
  reducers: {
    setCount: (state, action) => {
      return {
        ...state,
        ...action.payload,
      }
    },
    changeCount:(state, action)=>{
      return {
        ...state,
        [action.payload.name]:state[action.payload.name] + action.payload.count
      }
    }
    // clearUser: () => ({ ...initialState })
  }
})

export const { setCount, changeCount } = countSlice.actions
export default countSlice.reducer
