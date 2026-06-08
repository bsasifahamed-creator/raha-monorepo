module.exports = Object.freeze({
  MC_MODULE_NAME: "", // module name
  MC_TOKEN_VALID_GENERAL_ROUTE:
    'JHGF@LK78mnX4R5T@2M9CsdF8NopQZa&0mQQRZxJGtBi7O%28bWUPcR6Ex406*hk6SU&*F5Tzw1bwv*r2fqjStS7BcUjzpUyeAye0I&yTeqG@MLmXPGHrU2?ZopYxmkxgspWnl58OOYBD#fPdVAVUCrcqIe%cQq#X@XUvhXc7DU87f5bbG@YUnJV4FxnEWq63X?ObNtIbeZlSbS5vAIe2KZB2KAS&r&p#3VMJdJG1uh&MXRa!0e4gSP6dxrohQ9', // login token valid
  MC_INSERT_FAILED_REQUEST: true, // insert failed request ,in case of failed request attempt
  MC_DELETE_SUCCESS_FAILED_REQUEST: true, // delete failed request ,in case of success request attempt
  MC_CHECK_FAILED_REQUEST: true, // check failed request ,in case of request attempt
  MC_API_TOKEN_VALID_KEY: 'Tokenvalid', // Header Token valid key
  MC_API_ACCESS_TOKEN_KEY: 'Authorization', // Header access token key
  MC_SUCCESS_STATUS_CODE: 200, // default success Status code
  MC_FAILED_STATUS_CODE: 400, // default failed status code
  MC_DEFAULT_SUCCESS_RESPONSE: { success: true, message: '' }, // default response code
  MC_ENCRYPT_KEY:
    'JQO-AXTtplUcnkNWiz@PNC-CoyJqMJWz)7IIth4jejQb#ZL7AlD1-4YQk70BuatnUgyHUPMsxfndgOen5zqvaJRg#Owc@pUmqRWDRxxMdOoIhy0-YCLO-OFS4Lmt@lOLBUoS7YGiGZ-ayQZOUa(6Xyho4Jw#nYK#38haw5v2uw#h(Q642pEL6ATqo@DZU(vTijFrcbvL220NE(Na8srAf6g9NBqoSll*v)FG*NBWkNz0AdAVEFL6fV-nBVDxR6Ul', // encrypt key for jwt encode/decode
  MC_GENERATE_IF_USER_NOT_FOUND: true, // whether to generate user if not found
  MC_OTP_TYPE_NUMBER: true, // otp type number
  MC_OTP_LENGTH: 4, // otp length
  MC_OTP_EXPIRY_TIME_SECONDS: 10 * 60, // otp expiry time seconds
  MC_OTP_TYPE_LINK: false, // send otp as link
  MC_SINGLE_AUTH_TOKEN: false, // only one session exist
  MC_REMOVE_OTHER_SESSIONS_CHANGE_PASSWORD: true // Whether wants to remove session while change password
})
