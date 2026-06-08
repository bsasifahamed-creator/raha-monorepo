module.exports = Object.freeze({
  COUPON_TYPE_LOYALTY_POINTS: 'LOYALTY_POINTS',
  COUPON_CODE_PREFIX: 'rl',
  COUPON_CODE_LENGTH: 10, //Including prefix,
  TEST_COUPON_CODES: process.env.TEST_COUPON_CODES.split(',') || [],
  DEFAULT_COUPON_TEMPLATE_PATH: 'coupon/qr-template-image.hbs',
  DEFAULT_COUPON_BASIC_PDF_PATH: 'coupon/qr-basic-pdf.hbs',
  DEFAULT_COUPON_TEMPLATE_PDF_PATH: 'coupon/qr-template-pdf-default.hbs',
  COUPON_SERIAL_NUMBER_START_FROM: 1000,
  COUPONS_LIMIT_FOR_PDF: 1000
})
