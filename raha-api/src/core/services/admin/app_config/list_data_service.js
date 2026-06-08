const module_repo = require('../../../repos/appconfig_repo')
const ModuleRepo = new module_repo()

module.exports = async ({ id = "", searchText = '', limit = 0, skip = 0, order_by_field = {} }) => {
    const data = { message: "", data: [] }
    const filter_params = {}
    if (id && id != "") {
        filter_params._id = id
    }
    if (searchText && searchText != "") {
        filter_params.site_key = new RegExp(searchText, 'i')
    }
    data.data = await ModuleRepo.getDetailedData(filter_params, limit, skip, order_by_field)
    return data
}