import { createMiddleware } from 'hono/factory'

export type Tenant = {
  id: string
  name: string
  domain: string
}

declare module 'hono' {
  interface ContextVariableMap {
    tenant: Tenant
  }
}

/**
 * Tenant middleware stub.
 *
 * TODO: Implement real tenant resolution (e.g., from subdomain or header).
 * For now, a fake tenant is attached to the context.
 */
export const tenant = createMiddleware(async (c, next) => {
  const fakeTenant: Tenant = {
    id: 'tenant-1',
    name: 'Acme Corp',
    domain: 'acme.example.com',
  }

  c.set('tenant', fakeTenant)
  await next()
})
