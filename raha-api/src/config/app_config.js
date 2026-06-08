// ALL ROOT APP CONFIG LIES IN THIS FILE
module.exports = Object.freeze({
  DEFAULT_DIAL_CODE: '+91',
  AWS_S3: {
    S3_ACCESS_KEY_ID: (process.env.R2_ACCESS_KEY_ID || '').trim().replace(/^["'](.+)["']$/, '$1'),
    S3_SECRET_ACCESS_KEY: (process.env.R2_SECRET_ACCESS_KEY || '').trim().replace(/^["'](.+)["']$/, '$1'),
    S3_BUCKET_REGION: 'auto',
    S3_BUCKET_NAME: (process.env.R2_BUCKET_NAME || '').trim().replace(/^["'](.+)["']$/, '$1'),
    S3_ENDPOINT: `https://${(process.env.R2_ACCOUNT_ID || '').trim().replace(/^["'](.+)["']$/, '$1')}.r2.cloudflarestorage.com`,
    S3_PUBLIC_URL: (process.env.R2_PUBLIC_URL || '').trim().replace(/^["'](.+)["']$/, '$1'),
  },
  EMAIL_PROVIDER: {
    FROM: '',
    EMAIL_HOST: '',
    PORT: 587,
    AUTH_USER: '',
    AUTH_PASSWORD: ''
  },
  UPLOADS_BASE_URL: process.env.BASEURL + '/uploads',
  ASSETS_BASE_URL: process.env.BASEURL + '/assets',
  FRONTEND_URL: process.env.FRONTEND_URL
})
