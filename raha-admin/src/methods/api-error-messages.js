export const ErrorCodes = {
  badRequest: 400,
  unauthorized: 401,
  notFound: 404,
  internalServerError: 500,
  forbidden : 403
}

export default Object.freeze({
  [ErrorCodes.badRequest]: "Bad Request",
  [ErrorCodes.unauthorized]: "Unauthorized",
  [ErrorCodes.notFound]: "Not Found",
  [ErrorCodes.internalServerError]: "Internal Server Error",
  [ErrorCodes.forbidden]: "Forbidden",
})
