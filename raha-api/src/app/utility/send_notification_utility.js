const { fcm_api_key } = require('../../config/config');
const { post_request } = require('../../core/utility/helpers/axios_helper');

const FCM_API_KEY = fcm_api_key ?? "";
const URL = "https://fcm.googleapis.com/fcm/send";
const CLICK_ACTION = "FLUTTER_NOTIFICATION_CLICK";
const MAX_SEND_LIMIT = 1000;

exports.send_notification = async (title = "", message = "", firebase_client_tokens = [], channel_id = "", payload = "") => {
    if (firebase_client_tokens.length <= MAX_SEND_LIMIT) {
        return await send_notification_meta(title, message, firebase_client_tokens, channel_id, CLICK_ACTION, payload, FCM_API_KEY);
    } else {
        $firebase_data = firebase_client_tokens.splice(0, MAX_SEND_LIMIT);
        await send_notification_meta(title, message, $firebase_data, channel_id, CLICK_ACTION, payload, FCM_API_KEY);
        return exports.send_notification(title, message, firebase_client_tokens, channel_id, payload);
    }
}


const send_notification_meta = async (title = "", message = "", firebase_client_tokens = [], channel_id = "", click_action = "", payload = "", $fcm_api_key = "") => {
    try {
        msg = { 'body': message, 'title': title, "click_action": click_action, 'payload': payload };
        if (channel_id != "") {
            msg['android_channel_id'] = channel_id;
        }
        fields = { 'registration_ids': firebase_client_tokens, 'notification': msg, 'data': msg };
        const headers = {
            'Authorization': `key=${FCM_API_KEY}`,
            'Content-Type': 'application/json'
        }
        return await post_request(URL, fields, headers);
    } catch (e) {
        console.log('e :>> ', e);
    }
}

exports.send_notification_web = async (title = "", message = "", $firebase_device_tokens = []) => {
    try {
        const msg = {
            'body': message, 'title': title, 'sound': 'mySound',
            'click_action': '',
            "icon": "",
            'url': "",
        };
        const fields = { 'registration_ids': $firebase_device_tokens, 'notification': msg, 'data': msg };

        const headers = {
            'Authorization': `key=${FCM_API_KEY}`,
            'Content-Type': 'application/json'
        }
        return await post_request(URL, fields, headers);
    } catch (e) {
    }

}

