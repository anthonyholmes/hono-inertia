import { zValidator } from '@hono/zod-validator'
import type { Context } from 'hono'
import { z } from 'zod'
import { render } from '../support/inertia'
import { PostService } from '../services/post-service'
import { createPost } from '../actions/posts/create-post'
import { updatePost } from '../actions/posts/update-post'
import { deletePost } from '../actions/posts/delete-post'
import { formatValidationErrors } from '../support/validation'

export const postSchema = z.object({
  title: z.string().min(1, 'Title is required').max(255),
  body: z.string().min(1, 'Body is required'),
})

function getId(c: Context): string {
  const id = c.req.param('id')
  if (!id) {
    throw new Error('Missing route parameter: id')
  }
  return id
}

export const PostsController = {
  index(c: Context) {
    const posts = PostService.list()
    return render(c, 'Posts/Index', { posts })
  },

  create(c: Context) {
    return render(c, 'Posts/Create')
  },

  show(c: Context) {
    const post = PostService.findOrFail(getId(c))
    return render(c, 'Posts/Show', { post })
  },

  edit(c: Context) {
    const post = PostService.findOrFail(getId(c))
    return render(c, 'Posts/Edit', { post })
  },

  async store(c: Context) {
    const data = (await c.req.json()) as { title: string; body: string }
    const post = await createPost(data)
    return render(c, 'Posts/Show', { post })
  },

  async update(c: Context) {
    const data = (await c.req.json()) as { title: string; body: string }
    const post = await updatePost(getId(c), data)
    return render(c, 'Posts/Show', { post })
  },

  async destroy(c: Context) {
    await deletePost(getId(c))
    return render(c, 'Posts/Index', { posts: PostService.list() })
  },
}

export const validatePost = zValidator('json', postSchema, (result, c) => {
  if (!result.success) {
    return c.json({ errors: formatValidationErrors(result.error) }, 422)
  }
})
