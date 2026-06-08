const HandleBars = require('handlebars')
const { readFile } = require('./fs_utility')
const { getYear } = require('../date_utility')

module.exports = {
  HandleBars,
  compile: (templatePath) => {
    const compiledTemplate = HandleBars.compile(
      readFile(`src/templates/${templatePath}`)
    )
    return (context = {}) =>
      compiledTemplate({
        baseURL: `${process.env.BASEURL}/email_assets`,
        currentYear: getYear(),
        ...context,
      })
  },
  preCompile: (templatePath) => HandleBars.precompile(readFile(templatePath)),
  template: HandleBars.template
}
