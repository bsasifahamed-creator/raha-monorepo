module.exports = (otpLength = 6) => {
  return [...Array(otpLength)].reduce(
    (otpToSave) => `${otpToSave}${Math.floor(Math.random() * 10)}`,
    ''
  )
}
