import type { Context } from 'hono'
import type { PageName } from '@hono/inertia'

declare module 'hono' {
  interface ContextVariableMap {
    inertiaSharedProps: Record<string, unknown>
  }
}

export function render(
  c: Context,
  component: PageName,
  props: Record<string, unknown> = {}
) {
  const shared = c.get('inertiaSharedProps')
  return c.render(component, { ...shared, ...props } as any)
}
