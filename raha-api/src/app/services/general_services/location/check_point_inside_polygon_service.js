
const inside = (point, vs) =>  {
        var inside = false;
        try{
                var x = point[0], y = point[1];
                for (var i = 0, j = vs.length - 1; i < vs.length; j = i++) {
                        var xi = vs[i][0], yi = vs[i][1];
                        var xj = vs[j][0], yj = vs[j][1];

                        var intersect = ((yi > y) != (yj > y))
                            && (x < (xj - xi) * (y - yi) / (yj - yi) + xi);
                        if (intersect) inside = !inside;
                    }
            }
        catch(_){
                    inside=false
                }
        return inside;
    }


/**
 * Check Point Inside Polygon
 *
 *
 * @param {array} point [latitude,longitude]
 * @param {array} polygon_points [
 *                                   [latitude,longitude]
 *                              ]
 *
 *
 */
module.exports = async (params) => {
        var data = {success:false,message:""}
        try{
                if(inside(params.point,params.polygon_points)){
                        data.success = true
                    }
            }
        catch(_){}
        return data
    }