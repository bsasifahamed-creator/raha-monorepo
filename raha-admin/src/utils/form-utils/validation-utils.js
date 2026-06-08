export const notEmpty =
  (message = 'This field cannot be empty') =>
  (value) => {
    if (!value || value.trim().replace(/\n/g, '') === '') {
      return message
    }
    return true 
  }
