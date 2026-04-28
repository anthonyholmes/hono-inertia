import type { Context } from 'hono'
import { render } from '../support/inertia'

export const HomeController = {
  index(c: Context) {
    return render(c, 'Home')
  },
}
