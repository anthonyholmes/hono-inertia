import { Link } from '@inertiajs/react'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50">
      <div className="max-w-xl text-center p-8">
        <h1 className="text-4xl font-bold text-slate-900 mb-4">
          Welcome to Hono Inertia
        </h1>
        <p className="text-slate-600 mb-8">
          A Laravel-like structure using Hono, Inertia, React, and Vite.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/dashboard"
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Dashboard
          </Link>
          <Link
            href="/posts"
            className="px-4 py-2 bg-white text-slate-700 border border-slate-300 rounded hover:bg-slate-50"
          >
            Posts
          </Link>
        </div>
      </div>
    </div>
  )
}
