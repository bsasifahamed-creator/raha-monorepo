const BASE_URL = process.env.BASEURL

module.exports = () => {
  return new Array(
    {
      keyName: 'tempFolderBaseUrl',
      folderPath: ''
    },
    {
      keyName: 'uploadsFolderBaseUrl',
      folderPath: '/uploads'
    }
  ).reduce((fullBaseURLs, eachFolderPath) => {
    return {
      ...fullBaseURLs,
      [eachFolderPath.keyName]: BASE_URL + eachFolderPath.folderPath
    }
  }, {})
}
