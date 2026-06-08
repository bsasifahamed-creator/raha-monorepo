const get_config_core_service = require('../../../../core/services/admin/app/get_config_data_service')
const get_file_base_urls_service = require('../../../../core/services/admin/app/get_file_base_urls_service')

module.exports = async (isGeneral = false) => {
  if (isGeneral){
    return {
      data: get_file_base_urls_service(),
      message: ''
    }
  }
  const coreConfig = await get_config_core_service()
  return {
    data: {
      ...coreConfig
    },
    message: ''
  }
}
