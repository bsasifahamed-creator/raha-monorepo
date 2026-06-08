const { MC_TOKKEN_COOKEE_NAME, MC_TOKKEN_SESSION_NAME, MC_TOKKEN_FIELD_NAME } = require('../constants/module_constants')
const verify_csrf_tokken_service = require('../services/verify_csrf_tokken_service')



module.exports = async(req,res,next) => {
        try{
                const tokken = req.cookies[MC_TOKKEN_COOKEE_NAME] //getting tokken from cookee
                const csrfTokkenHash = req.session[MC_TOKKEN_SESSION_NAME] //getting tokken hash from session
                if(tokken && csrfTokkenHash){
                        const csrfTokken = req.body[MC_TOKKEN_FIELD_NAME] //getting tokken from post body
                        if(await verify_csrf_tokken_service({csrfTokken,csrfTokkenHash})){ //verifying tokken service
                                return next() //next success
                            }
                    }
            }
        catch(_){}
        return res.status(419).send("Page expired") //error case
    }