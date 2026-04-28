import type { Context } from 'hono'

export function redirect(c: Context, url: string, status: 302 | 301 = 302) {
  return c.redirect(url, status)
}
