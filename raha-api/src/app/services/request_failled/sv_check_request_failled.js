const RequestFailedRepo = require('../../../core/repos/request_failed_repo')
const {
  APP_FAILED_REQUEST_MAX_COUNT
} = require('../../../core/utility/constants/app_constants')

/**
 * Checking If Failled Attempts Exist for Apis
 *
 *
 * @param {*} params
 * @subParam {String} ip_address
 *
 *
 */
module.exports.check = async (params) => {
  const ip_address = params.ip_address
  const attempts = await RequestFailedRepo.getDocumentsCount({ ip_address })
  if (attempts < APP_FAILED_REQUEST_MAX_COUNT) {
    return true
  }
  return false
}
