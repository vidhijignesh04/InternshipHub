function validateRequest({ body, params, query }) {
  return function requestValidator(request, response, next) {
    const parsed = {}

    for (const [key, schema] of Object.entries({ body, params, query })) {
      if (!schema) continue

      const result = schema.safeParse(request[key])
      if (!result.success) {
        return response.status(400).json({
          message: 'Request validation failed.',
          errors: result.error.issues.map((issue) => ({
            path: issue.path.join('.'),
            message: issue.message,
          })),
        })
      }

      parsed[key] = result.data
    }

    request.validated = parsed
    return next()
  }
}

export default validateRequest
