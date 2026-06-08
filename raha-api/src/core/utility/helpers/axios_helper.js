const axios = require('axios')

const axiosRequest = (method) => async (url, body,  headers , options) => {
  const response = await axios({
    method: method,
    url: url,
    data: body,
    headers,
    options
  })
  return response.data
}

module.exports = {
  post_request: axiosRequest('post'),
  get_request: axiosRequest('get'),
  delete_request: axiosRequest('delete')
}
