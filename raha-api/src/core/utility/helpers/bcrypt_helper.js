const bcrypt = require("bcryptjs")

module.exports = {
    hashString: async (stringToEncrypt, saltLength = 8) => await bcrypt.hash(stringToEncrypt, saltLength),
    hashPassword: async (passwordToHash = '') => {
        const saltToUse = await bcrypt.genSalt()
        return await bcrypt.hash(passwordToHash, saltToUse)
    },
    compareHashes: bcrypt.compare
}