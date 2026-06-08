const { MC_SECRET_KEY } = require('../constants/module_constants')
const { verify_data } = require('../utility/general_utility')


module.exports = async ({csrfTokken='',csrfTokkenHash=''})=>{
        try{
                return await verify_data(MC_SECRET_KEY,csrfTokken,csrfTokkenHash) //verify csrf with hash
            }
        catch(_){}
    }