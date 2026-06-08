const { createSlice } = require('@reduxjs/toolkit')

/**
 * @typedef {Object} UserGroup
 * @property {number|null} id - ID of the user group
 * @property {string} name - Name of the user group
 * @property {boolean} is_super_user - Whether the user group has super user privileges
 */

/**
 * @typedef {Object} Permission
 * @property {number|null} id - ID of the permission
 * @property {string} name - Name of the permission
 * @property {string} label - Label of the permission
 * @property {string} module_name - Name of the permission module
 */

/**
 * @typedef {Object} UserState
 * @property {number|null} id - ID of the user
 * @property {string} name - Name of the user
 * @property {string} email - Email address of the user
 * @property {string} token - Auth token of the user
 * @property {number|null} user_group_id - ID of the user's group
 * @property {UserGroup} user_group - Information about the user group
 * @property {boolean} is_logged_in - Whether the user is currently logged in
 * @property {boolean} is_super_user - Whether the user is a super user
 * @property {Permission[]} permissions - List of permission keys the user has
 */

/** @type {UserState} */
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

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    /**
     * @param {UserState} state
     * @param {Object} action
     * @param {UserState} action.payload
     * @returns {UserState}
     */
    setUser: (state, action) => {
      return {
        ...state,
        ...action.payload,
        is_logged_in: true
        // is_super_user: action.payload?.user_group?.is_super_user || false
      }
    },

    /**
     * @returns {UserState}
     */
    clearUser: () => ({ ...initialState })

    /**
     * Sets the permissions for the currently logged-in user.
     *
     * @param {UserState} state
     * @param {Object} action
     * @param {Permission[]} action.payload
     */
    // setUserPermissions: (state, action) => {
    //   state.permissions = action.payload
    // }
  }
})

export const { setUser, clearUser } = userSlice.actions
export default userSlice.reducer
