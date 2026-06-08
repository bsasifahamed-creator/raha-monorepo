export const formatWithCommas = (amount, options = {}) => {
  const { compact = false, showFraction = false } = options

  if (isNaN(amount)) return 0

  if (compact) {
    if (amount >= 1e7) {
      return `${(amount / 1e7).toFixed(showFraction ? 2 : 1)} Cr`
    } else if (amount >= 1e5) {
      return `${(amount / 1e5).toFixed(showFraction ? 2 : 1)} L`
    }
    // else if (amount >= 1e5) {
    //   return `${(amount / 1e3).toFixed(showFraction ? 2 : 0)}K`
    // }
  }

  return new Intl.NumberFormat('en-IN', {
    maximumFractionDigits: showFraction ? 2 : 0
  }).format(amount)
}
