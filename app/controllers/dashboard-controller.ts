import type { Context } from 'hono'
import { render } from '../support/inertia'

export const DashboardController = {
  index(c: Context) {
    return render(c, 'Dashboard')
  },
}
