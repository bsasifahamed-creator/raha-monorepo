import { DEFAULT_PHONE_REGEX } from "../app/constants"

const defaultPhoneNumberValidator = (label='Phone Number', requiredField = true) => {
  return {
    ...(requiredField && {
      required: `${label} is required`
    }),
    minLength: {
      value: 9,
      message: `${label} must be exactly 9 digits long`
    },
    maxLength: {
      value: 9,
      message: `${label} must be exactly 9 digits long`
    },
    pattern: {
      value: DEFAULT_PHONE_REGEX,
      message: `Enter a valid UAE mobile number for ${label} (e.g., 5xxxxxxxx)`
    }
  }
}

export default defaultPhoneNumberValidator
