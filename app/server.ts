import { Hono } from 'hono'
import { inertia } from '@hono/inertia'
import { rootView } from './root-view'
import { sharedInertiaProps } from './http/middleware/inertia'
import { webRoutes } from './routes/web'
import { apiRoutes } from './routes/api'

const app = new Hono()

app.use(
  inertia({
    version: '1',
    rootView,
  })
)

app.use('*', sharedInertiaProps)

app.route('/', webRoutes)
app.route('/api', apiRoutes)

export default app
