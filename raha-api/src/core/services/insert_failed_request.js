//repos
const RequestFailedRepo = require('../../core/repos/request_failed_repo')

//insert request failed
module.exports = async (ip_address) => {
  //Save failed request
  return await RequestFailedRepo.saveData({ ip_address })
}
