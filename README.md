# Hono Inertia App

A Laravel-like project structure using **Hono**, **Inertia.js**, **React**, and **Vite**.

## Folder Structure

```
app/
  server.ts                 # Main Hono app/kernel
  root-view.tsx             # HTML shell (Laravel's app.blade.php equivalent)
  pages.gen.ts              # Auto-generated page name types
  routes/
    web.ts                  # Web routes (Inertia responses)
    api.ts                  # API routes (JSON responses)
  http/middleware/
    auth.ts                 # Auth middleware stub
    inertia.ts              # Shared Inertia props middleware
    tenant.ts               # Tenant middleware stub
  support/
    inertia.ts              # `render()` helper for controllers
    redirect.ts             # Redirect helper
    validation.ts           # Validation error formatter
  controllers/
    home-controller.ts
    dashboard-controller.ts
    posts-controller.ts
  actions/
    posts/
      create-post.ts
      update-post.ts
      delete-post.ts
  services/
    post-service.ts
  repositories/
    post-repository.ts      # In-memory data layer
  pages/
    Home.tsx
    Dashboard.tsx
    Posts/
      Index.tsx
      Show.tsx
      Create.tsx
      Edit.tsx
resources/
  client.tsx                # Client-side Inertia bootstrap
  style.css                 # Global styles + minimal utilities
```

## How Routes Map to Controllers

Routes live in `app/routes/web.ts` and `app/routes/api.ts`. Controllers are simple objects with methods:

```ts
// app/routes/web.ts
router.get('/posts', PostsController.index)
router.post('/posts', validatePost, PostsController.store)

// app/controllers/posts-controller.ts
export const PostsController = {
  index(c: Context) {
    const posts = PostService.list()
    return render(c, 'Posts/Index', { posts })
  },
  // ...
}
```

Validation middleware (e.g., `validatePost`) is applied in the route file, keeping controllers thin.

## How Inertia Pages Are Resolved

The client entry (`resources/client.tsx`) uses Vite's `import.meta.glob` to dynamically import pages:

```ts
resolve: async (name) => {
  const pages = import.meta.glob('../app/pages/**/*.tsx')
  const page = await pages[`../app/pages/${name}.tsx`]()
  return page.default
}
```

Page names match the file path inside `app/pages/`:
- File: `app/pages/Posts/Index.tsx`
- Name: `Posts/Index`

## How Shared Props Work

`app/http/middleware/inertia.ts` sets shared props on every Inertia response:

```ts
export const sharedInertiaProps = createMiddleware(async (c, next) => {
  c.set('inertiaSharedProps', {
    appName: 'Hono Inertia App',
    auth: { user: null },
    flash: { success: null, error: null },
  })
  await next()
})
```

The `render()` helper in `app/support/inertia.ts` automatically merges these with page-specific props before calling `c.render()`.

## How to Add a New Resource

1. **Create the page components** in `app/pages/` (e.g., `app/pages/Tasks/Index.tsx`).
2. **Create the repository** in `app/repositories/` for data access.
3. **Create the service** in `app/services/` for business logic.
4. **Create actions** in `app/actions/` for create/update/delete operations.
5. **Create the controller** in `app/controllers/` and use `render(c, 'Tasks/Index', props)`.
6. **Register routes** in `app/routes/web.ts`.

The Vite plugin will automatically detect new pages and regenerate `app/pages.gen.ts` with updated types.

## Scripts

```bash
# Start the dev server
npm run dev

# Type-check the project
npm run typecheck

# Build for production
npm run build
```

## Tech Stack

- [Hono](https://hono.dev) — Web framework
- [@hono/inertia](https://github.com/honojs/middleware/tree/main/packages/inertia) — Inertia.js middleware
- [@inertiajs/react](https://inertiajs.com) — React adapter
- [React](https://react.dev) — UI library
- [Vite](https://vitejs.dev) — Build tool
- [Zod](https://zod.dev) — Schema validation
