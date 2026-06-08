const updateProfileService = require('../../../../core/services/admin/profile/update_profile_service')
module.exports = ({ profileImage }, userId) =>
  updateProfileService({ profileImage }, userId)
