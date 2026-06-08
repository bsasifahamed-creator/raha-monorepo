//var distance = require('google-distance-matrix');
const {
  GOOGLE_DISTANCE_API_KEY
} = require('../../../utility/constants/app_constants')

const MESSAGE_ERROR = 'Error Occured'
const MESSAGE_ERROR_DISTANCE = 'No distances found'

var curl_repo = require('../../../general_repos/curl_repo')

const GS_URL = 'https://maps.googleapis.com/maps/api/distancematrix/json'
const GS_UNITS = 'metric'

/**
 * Google distance Service
 *
 *
 * @param {String} originLocations - eg: "41.8337329,-87.7321554"
 * @param {String} destinationLocations - eg: "40.7421,-73.9914"
 * eg:{originLocations:"41.8337329,-87.7321554",destinationLocations:"40.7421,-73.9914"}
 *
 *
 */
module.exports = async (params = {}) => {
  var data = { success: false, message: '', distance_data: {} }
  try {
    var parameters = {
      destinations: params.destinationLocations,
      origins: params.originLocations,
      units: GS_UNITS,
      key: GOOGLE_DISTANCE_API_KEY
    }
    var url = GS_URL
    var distances = await curl_repo.getRequest(url, {}, parameters)
    //console.log(data)
    if (!distances) {
      data.message = MESSAGE_ERROR_DISTANCE
      return data
    }
    if (distances.status == 'OK') {
      if (distances.rows[0].elements[0].status === 'OK') {
        data.success = true
        data.distance_data = distances.rows[0].elements[0]
      } else {
        data.message = MESSAGE_ERROR_DISTANCE
      }
    } else {
      data.message = MESSAGE_ERROR_DISTANCE
    }
  } catch (e) {
    data = { success: false, message: MESSAGE_ERROR, distance_data: {} }
  }
  return data
}
