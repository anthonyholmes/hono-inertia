import { Link } from '@inertiajs/react'

export default function Dashboard() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-4xl mx-auto p-8">
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Dashboard</h1>
        <p className="text-slate-600 mb-6">
          This is your dashboard. You can manage your content here.
        </p>
        <div className="flex gap-4">
          <Link
            href="/posts"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Manage Posts
          </Link>
          <Link
            href="/"
            className="px-4 py-2 bg-white text-slate-700 border border-slate-300 rounded hover:bg-slate-50"
          >
            Back Home
          </Link>
        </div>
      </div>
    </div>
  )
}
