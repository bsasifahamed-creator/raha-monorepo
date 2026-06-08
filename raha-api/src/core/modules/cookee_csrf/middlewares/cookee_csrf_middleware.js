const { MC_TOKKEN_COOKEE_NAME, MC_TOKKEN_SESSION_NAME, MC_TOKKEN_MAX_TIME } = require("../constants/module_constants")
const generate_csrf_tokken_service = require('../services/generate_csrf_tokken_service')



module.exports = async (req,res,next)=>{
        try{
                const tokken = req.cookies[MC_TOKKEN_COOKEE_NAME] //tokken passing from cookiee
                const tokkenHashed = req.session[MC_TOKKEN_SESSION_NAME] //original hashed from session
                if(tokken && tokkenHashed){
                        req.csrfTokken = tokken //passing csrf tokken
                    }
                else{
                        const {csrfTokken,csrfTokkenHash} = await generate_csrf_tokken_service() //generating tokken
                        if(csrfTokken && csrfTokkenHash){ //if generation success
                                req.session[MC_TOKKEN_SESSION_NAME] = csrfTokkenHash //setting csrf hash to session
                                res.cookie(MC_TOKKEN_COOKEE_NAME, csrfTokken, { maxAge: MC_TOKKEN_MAX_TIME, httpOnly: true }) //setting csrf tokken to cookee
                                req.csrfTokken = csrfTokken  //passing csrf tokken
                            }
                    }
                next()
            }
        catch(_){}
    }   