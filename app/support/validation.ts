interface ZodLikeError {
  issues: Array<{
    path: PropertyKey[]
    message: string
  }>
}

export function formatValidationErrors(error: ZodLikeError): Record<string, string> {
  const formatted: Record<string, string> = {}

  for (const issue of error.issues) {
    const path = issue.path.join('.')
    formatted[path] = issue.message
  }

  return formatted
}
