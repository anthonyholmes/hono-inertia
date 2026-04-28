import { Link } from '@inertiajs/react'
import type { Post } from '../../repositories/post-repository'

export default function Show({ post }: { post: Post }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto p-8">
        <div className="bg-white rounded border border-slate-200 p-6">
          <h1 className="text-3xl font-bold text-slate-900 mb-4">
            {post.title}
          </h1>
          <p className="text-slate-700 leading-relaxed whitespace-pre-line">
            {post.body}
          </p>
          <div className="mt-6 text-sm text-slate-500">
            Created at: {new Date(post.createdAt).toLocaleString()}
          </div>
        </div>

        <div className="flex gap-4 mt-6">
          <Link
            href={`/posts/${post.id}/edit`}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Edit
          </Link>
          <Link
            href="/posts"
            className="px-4 py-2 bg-white text-slate-700 border border-slate-300 rounded hover:bg-slate-50"
          >
            Back to Posts
          </Link>
        </div>
      </div>
    </div>
  )
}
