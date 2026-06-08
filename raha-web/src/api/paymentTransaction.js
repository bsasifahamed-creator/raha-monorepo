const MODULE = 'payment_transaction'

export default Object.freeze({
  createCheckout: `/${MODULE}/create_checkout`,
  status: `/${MODULE}/status`,
  cancel: `/${MODULE}/cancel`
})
