const { MC_TOKKEN_LENGTH, MC_SECRET_KEY } = require('../constants/module_constants')
const { generate_tokken,encode_data } = require('../utility/general_utility')



module.exports = async()=>{
        try{
                const csrfTokken = generate_tokken(MC_TOKKEN_LENGTH) //generate csrf tokken
                const csrfTokkenHash = await encode_data(MC_SECRET_KEY,csrfTokken) //make csrf tokken hash
                return {csrfTokken,csrfTokkenHash} //returning
            }
        catch(_){}
    }