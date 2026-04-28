export type Post = {
  id: string
  title: string
  body: string
  excerpt: string
  createdAt: string
}

const posts: Post[] = [
  {
    id: '1',
    title: 'Hello Hono',
    body: 'This is the first post powered by Hono and Inertia.',
    excerpt: 'This is the first post...',
    createdAt: new Date().toISOString(),
  },
  {
    id: '2',
    title: 'Why Inertia?',
    body: 'Inertia lets you build modern SPAs without writing APIs.',
    excerpt: 'Inertia lets you build modern SPAs...',
    createdAt: new Date().toISOString(),
  },
]

export const PostRepository = {
  all(): Post[] {
    return [...posts]
  },

  find(id: string): Post | undefined {
    return posts.find((p) => p.id === id)
  },

  create(input: Omit<Post, 'id' | 'createdAt'>): Post {
    const post: Post = {
      ...input,
      id: String(posts.length + 1),
      createdAt: new Date().toISOString(),
    }
    posts.push(post)
    return post
  },

  update(id: string, input: Partial<Omit<Post, 'id' | 'createdAt'>>): Post | undefined {
    const index = posts.findIndex((p) => p.id === id)
    if (index === -1) return undefined

    posts[index] = { ...posts[index], ...input }
    return posts[index]
  },

  delete(id: string): boolean {
    const index = posts.findIndex((p) => p.id === id)
    if (index === -1) return false
    posts.splice(index, 1)
    return true
  },
}
