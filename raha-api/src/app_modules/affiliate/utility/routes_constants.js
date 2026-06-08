const DefaultRouteConstants = require("../../../core/utility/constants/default_route_constants")

module.exports = {
  ...DefaultRouteConstants,
  RC_SEND_VERIFICATION_MAIL: '/send_verification_mail',
  RC_CONFIRM_EMAIL_VERIFICATION: "/confirm_email_verification",
  RC_GET_PERMISSION_MODULES_USER: '/get_permission_modules_user',
  RC_CHECK_MODULE_PERMISSIONS:'/check_module_permissions',
  RC_GET_CONFIG_DATA: '/get_config_data',
  RC_SEND_OTP: '/send_otp',
  RC_REMOVE_PROFILE_IMAGE: '/remove_profile_image',
  RC_VERIFY_OTP: '/verify_otp'
}
