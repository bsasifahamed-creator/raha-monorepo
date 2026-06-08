const { readFile } = require('../../../core/utility/helpers/fs_utility')
const { HandleBars } = require('../../../core/utility/helpers/hbs_helper')

module.exports = () => {
  // partials
  HandleBars.registerPartial('button', readFile('src/templates/partials/button.hbs'))
  HandleBars.registerPartial('footer', readFile('src/templates/partials/footer.hbs'))
  HandleBars.registerPartial('header', readFile('src/templates/partials/header.hbs'))
  HandleBars.registerPartial('hello_name', readFile('src/templates/partials/hello_name.hbs'))
  HandleBars.registerPartial('paragraph', readFile('src/templates/partials/paragraph.hbs'))
}
