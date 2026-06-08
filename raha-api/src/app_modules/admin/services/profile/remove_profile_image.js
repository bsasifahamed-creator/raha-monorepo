const updateProfileService = require('../../../../core/services/admin/profile/update_profile_service')
module.exports = (userId) =>
  updateProfileService({ removeImage: true }, userId)
