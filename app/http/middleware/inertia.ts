import { createMiddleware } from 'hono/factory'

export const sharedInertiaProps = createMiddleware(async (c, next) => {
  c.set('inertiaSharedProps', {
    appName: 'Hono Inertia App',
    auth: {
      user: null,
    },
    flash: {
      success: null,
      error: null,
    },
  })

  await next()
})
