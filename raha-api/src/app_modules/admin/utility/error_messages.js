module.exports = {
  CommonErrors: {
    DATA_ALREADY_EXISTS: 'Data already exists',
    INVALID_ID_PROVIDED: 'Invalid ID',
    INSUFFICIENT_DATA: 'Insufficient data provided',
    notFound: 'Data not found',
    invalidCredentials: 'Invalid credentials',
    SOMETHING_WENT_WRONG: 'Something went wrong',
    TOKEN_NOT_FOUND: 'Token not found',
    INCORRECT_OLD_PASSWORD: 'Old password is incorrect',
    invalidEmail: 'Invalid email',
    EMAIL_ALREADY_USED: "Email already used",
    DELETE_FAILED : 'Delete failed'
  },
  BatchErrors: {
    BATCH_TITLE_MISSING: 'Batch name missing',
    BATCH_START_DATE_MISSING: 'Batch start date missing',
    BATCH_END_DATE_MISSING: 'Batch end date missing'
  },
  ProductErrors: {
    PRODUCT_TITLE_MISSING: 'Product name missing',
    PRODUCT_ALREADY_EXISTS: 'Product with this name already exists',
  },
  PermissionModuleErrors: {
    MODULE_NAME_MISSING: 'Module name missing'
  }
}
