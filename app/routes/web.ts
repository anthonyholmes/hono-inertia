import { Hono } from 'hono'
import { HomeController } from '../controllers/home-controller'
import { DashboardController } from '../controllers/dashboard-controller'
import { PostsController, validatePost } from '../controllers/posts-controller'

const router = new Hono()

router.get('/', HomeController.index)
router.get('/dashboard', DashboardController.index)
router.get('/posts', PostsController.index)
router.get('/posts/create', PostsController.create)
router.post('/posts', validatePost, PostsController.store)
router.get('/posts/:id', PostsController.show)
router.get('/posts/:id/edit', PostsController.edit)
router.put('/posts/:id', validatePost, PostsController.update)
router.delete('/posts/:id', PostsController.destroy)

export const webRoutes = router
