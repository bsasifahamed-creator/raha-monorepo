//repo
const auth_repo = require('../../repos/auth_repo')
const AuthRepo = new auth_repo()

//services
const send_notification_service = require('../../../../core/modules/cookee_firebase_notification/modules/admin_app/services/send_notification_service')

module.exports = async ({
  title = '',
  message = '',
  channel_id = '',
  click_action = '',
  payload = '',
  user_ids = [],
  send_all = false
}) => {
  const firebase_client_tokens = await AuthRepo.getFirebaseTokkensList(
    user_ids,
    send_all
  )
  return await send_notification_service({
    title,
    message,
    firebase_client_tokens,
    channel_id,
    click_action,
    payload
  })
}
