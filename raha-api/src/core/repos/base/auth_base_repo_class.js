const BaseDbRepo = require('./base_db_repo_class')

class AuthBaseRepo extends BaseDbRepo {
  constructor(module_model) {
    super(module_model)
  }

  async generateAuth(user_id, firebaseToken = '', single_auth = true) {
    return this.module_model.generateAuthTokenUserId(
      user_id,
      firebaseToken,
      single_auth
    )
  }

  async removeAuthTokken(tokken) {
    return this.module_model.removeAuthTokken(tokken)
  }

  async remove_other_tokkens(tokken) {
    return this.module_model.removeAuthTokkenExcept(tokken)
  }

  async getFirebaseTokkensData(filter = {}) {
    let data = []

    const dbData = await this.getFirebaseTokkensDbData(filter)
    let tokkens = []
    for (let i = 0; i < dbData.length; i++) {
      tokkens = tokkens.concat(dbData.tokens)
    }
    for (let j = 0; j < tokkens.length; j++) {
      if (tokkens[j].firebase_tokken != '') {
        data.push(tokkens[j].firebase_tokken)
      }
    }

    return data
  }

  async getFirebaseTokkensDbData(filter = {}) {
    return await this.module_model.find(filter, 'tokens').lean()
  }

  async getFirebaseTokkensList(ids = [], send_all = false) {
    let filter = { active: true }
    if (!send_all) {
      filter._id = { $in: ids }
    }
    return await this.getFirebaseTokkensData(filter)
  }

  async getFinalTokkenIdUser(id) {
    const user = await this.getData({_id: id})
    if (user) {
      return user.tokens[user.tokens.length - 1]._id.toString()
    }
  }
}

module.exports = AuthBaseRepo
