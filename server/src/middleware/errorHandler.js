function errorHandler(error, request, response, _next) {
  if (response.headersSent) return

  let statusCode = error.statusCode || 500
  let message = error.message || 'Internal server error.'

  if (error.name === 'CastError') {
    statusCode = 400
    message = 'Invalid resource identifier.'
  } else if (error.name === 'ValidationError') {
    statusCode = 400
    message = 'The submitted data is invalid.'
  } else if (error.code === 11000) {
    statusCode = 409
    message = 'A record with these details already exists.'
  }

  if (statusCode >= 500) {
    console.error(error)
    message = 'Internal server error.'
  }

  response.status(statusCode).json({ message })
}

export default errorHandler
