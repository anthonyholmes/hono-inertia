import { createMiddleware } from 'hono/factory'

/**
 * Auth middleware stub.
 *
 * TODO: Implement real authentication.
 * For now, all requests are allowed through.
 */
export const auth = createMiddleware(async (c, next) => {
  // TODO: Verify session/token and set c.set('authUser', user)
  await next()
})
