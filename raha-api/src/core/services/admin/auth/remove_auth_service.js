const AdminUserRepo = require('../../../repos/admin_user_repo')

module.exports = async ({ accessToken = '', userId, remove_all = false }) => {
  const data = { data: { loggedOut: false }, message: '' }
  const adminUser = await AdminUserRepo.getSingleValidData({ _id: userId })
  adminUser.removeAuthToken(accessToken, remove_all)
  data.data.loggedOut = true
  return data
}
