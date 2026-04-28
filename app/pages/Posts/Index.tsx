import { Link } from '@inertiajs/react'
import type { Post } from '../../repositories/post-repository'

export default function Index({ posts }: { posts: Post[] }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto p-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold text-slate-900">Posts</h1>
          <Link
            href="/posts/create"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Create Post
          </Link>
        </div>

        {posts.length === 0 ? (
          <p className="text-slate-500">No posts yet.</p>
        ) : (
          <div className="space-y-4">
            {posts.map((post) => (
              <Link
                key={post.id}
                href={`/posts/${post.id}`}
                className="block p-4 bg-white rounded border border-slate-200 hover:border-blue-400 transition"
              >
                <h2 className="text-xl font-semibold text-slate-900">
                  {post.title}
                </h2>
                <p className="text-slate-600 mt-1">{post.excerpt}</p>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
