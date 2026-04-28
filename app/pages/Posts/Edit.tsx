import { Link, useForm } from '@inertiajs/react'
import type { Post } from '../../repositories/post-repository'

export default function Edit({ post }: { post: Post }) {
  const form = useForm({
    title: post.title,
    body: post.body,
  })

  function submit(e: React.FormEvent) {
    e.preventDefault()
    form.put(`/posts/${post.id}`)
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-2xl mx-auto p-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-6">Edit Post</h1>

        <form onSubmit={submit} className="bg-white rounded border border-slate-200 p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Title
            </label>
            <input
              type="text"
              value={form.data.title}
              onChange={(e) => form.setData('title', e.target.value)}
              className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {form.errors.title && (
              <p className="text-red-600 text-sm mt-1">{form.errors.title}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Body
            </label>
            <textarea
              value={form.data.body}
              onChange={(e) => form.setData('body', e.target.value)}
              rows={6}
              className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            {form.errors.body && (
              <p className="text-red-600 text-sm mt-1">{form.errors.body}</p>
            )}
          </div>

          <div className="flex gap-4">
            <button
              type="submit"
              disabled={form.processing}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
            >
              {form.processing ? 'Saving...' : 'Save'}
            </button>
            <Link
              href={`/posts/${post.id}`}
              className="px-4 py-2 bg-white text-slate-700 border border-slate-300 rounded hover:bg-slate-50"
            >
              Cancel
            </Link>
          </div>
        </form>
      </div>
    </div>
  )
}
