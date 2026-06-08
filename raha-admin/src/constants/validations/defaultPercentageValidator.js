const defaultPercentageValidator = (label = 'Percentage', requiredField = true) => {
  return {
    ...(requiredField && {
      required: `${label} is required`
    }),
    pattern: {
      value: /^(100(\.0+)?|[0-9]{1,2}(\.[0-9]+)?)$/,
      message: `${label} must be a number between 0 and 100`
    },
    validate: (value) => {
      const num = parseFloat(value)
      if (isNaN(num)) return `${label} must be a valid number`
      if (num < 0 || num > 100) return `${label} must be between 0 and 100`
      return true
    }
  }
}

export default defaultPercentageValidator
