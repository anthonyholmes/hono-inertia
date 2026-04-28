import { HTTPException } from 'hono/http-exception'
import { PostRepository, type Post } from '../repositories/post-repository'

export const PostService = {
  list(): Post[] {
    return PostRepository.all()
  },

  findOrFail(id: string): Post {
    const post = PostRepository.find(id)
    if (!post) {
      throw new HTTPException(404, { message: 'Post not found' })
    }
    return post
  },

  create(input: { title: string; body: string }): Post {
    const excerpt = input.body.length > 100
      ? input.body.slice(0, 100) + '...'
      : input.body

    return PostRepository.create({
      title: input.title,
      body: input.body,
      excerpt,
    })
  },

  update(id: string, input: { title: string; body: string }): Post {
    const post = PostRepository.update(id, {
      title: input.title,
      body: input.body,
      excerpt: input.body.length > 100
        ? input.body.slice(0, 100) + '...'
        : input.body,
    })

    if (!post) {
      throw new HTTPException(404, { message: 'Post not found' })
    }

    return post
  },

  delete(id: string): void {
    const deleted = PostRepository.delete(id)
    if (!deleted) {
      throw new HTTPException(404, { message: 'Post not found' })
    }
  },
}
