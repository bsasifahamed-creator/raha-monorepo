
const check = (checkPoint, centerPoint, radiusKm) => {
        try{
                var ky = 40000 / 360;
                var kx = Math.cos(Math.PI * centerPoint[0] / 180.0) * ky;
                var dx = Math.abs(centerPoint[1] - checkPoint[1]) * kx;
                var dy = Math.abs(centerPoint[0] - checkPoint[0]) * ky;
                return Math.sqrt(dx * dx + dy * dy) <= radiusKm;
            }
        catch(_){}
        return false
    }


/**
 * Check Point Inside Polygon
 *
 *
 * @param {array} centerPoint [latitude,longitude]
 * @param {array} checkPoint [latitude,longitude]
 * @param {Number} radius - radius in km
 *
 *
 */
module.exports = async (params) => {
        console.log(params)
        var data = {success:false,message:""}
        try{
                if(check(params.centerPoint,params.checkPoint,params.radius)){
                        data.success = true
                    }
            }
        catch(_){}
        return data
    }