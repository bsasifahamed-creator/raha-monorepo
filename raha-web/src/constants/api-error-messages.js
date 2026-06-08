export const ERROR_CODES = {
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
  FORBIDDEN: 403
}

export default Object.freeze({
  [ERROR_CODES.BAD_REQUEST]: 'Bad Request',
  [ERROR_CODES.UNAUTHORIZED]: 'Unauthorized',
  [ERROR_CODES.NOT_FOUND]: 'Not Found',
  [ERROR_CODES.INTERNAL_SERVER_ERROR]: 'Internal Server Error',
  [ERROR_CODES.FORBIDDEN]: 'Forbidden'
})
