const AuthBaseRepo = require('./base/auth_base_repo_class')
//Model File
const module_model = require('../models/Adminuser')

class AdminUserRepo extends AuthBaseRepo {
  constructor() {
    super(module_model)
  }

  async makeAuth(
    username,
    password,
    single_auth
  ) {
    const user = await module_model.authFindByCredentials(
      username,
      password
    )
    if (user && user.usergroup.active) {
      const accessToken = await user.generateAuthToken(single_auth)
      return { user: user.toJSON(), accessToken }
    }
    return {}
  }

  async removeAuthToken(token, remove_all = false) {
    return await module_model.removeAuthToken(token, remove_all)
  }

  async checkAuthTokenDetailed(authTokenToCheck) {
    return await module_model.checkAuthProfileToken(authTokenToCheck)
  }
}

module.exports = new AdminUserRepo()
