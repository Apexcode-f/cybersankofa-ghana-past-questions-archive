# Cybersankofa Archive

[![[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Apexcode-f/cybersankofa-ghana-past-questions-archive)]](https://deploy.workers.cloudflare.com)

A modern full-stack web application built on Cloudflare Workers, featuring a responsive React frontend with Tailwind CSS and shadcn/ui components, powered by a type-safe Hono backend for API routes.

## ✨ Features

- **Full-Stack Cloudflare Deployment**: Single `wrangler deploy` for both React app and API Worker.
- **Modern React Stack**: TypeScript, Vite, React Router, Tanstack Query, Zustand, Framer Motion.
- **Beautiful UI**: shadcn/ui components, Tailwind CSS with custom design system, dark/light theme support.
- **API-First Backend**: Hono routing with CORS, logging, error handling, and hot-reloadable user routes.
- **Developer Experience**: Bun scripts, hot module replacement, error reporting, mobile-responsive hooks.
- **Production-Ready**: Type-safe code, ESLint, Tailwind animations, SEO-friendly SPA handling.
- **Performance Optimized**: Cloudflare ASSETS for instant global CDN delivery.

## 🛠 Tech Stack

- **Frontend**: React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui, Lucide Icons, React Router, Tanstack Query, Sonner (Toasts), Framer Motion
- **Backend**: Cloudflare Workers, Hono, TypeScript
- **State & Forms**: Zustand, React Hook Form, Zod
- **UI Utils**: clsx, Tailwind Merge, class-variance-authority
- **Build Tools**: Bun, Wrangler, Vite Cloudflare Plugin
- **Other**: Immer, UUID, Date-fns, Recharts

## 🚀 Quick Start

### Prerequisites

- [Bun](https://bun.sh) installed
- [Cloudflare Account](https://dash.cloudflare.com) with Workers enabled
- [Wrangler CLI](https://developers.cloudflare.com/workers/wrangler/install-update/) (`bun install -g wrangler`)

### Installation

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd cybersankofa-archive-h2s3larw9y91jmeehui1x
   ```

2. Install dependencies:
   ```bash
   bun install
   ```

3. Configure environment (optional, for production):
   ```bash
   wrangler secret put YOUR_SECRET
   # Edit wrangler.jsonc if needed
   ```

### Development

- Start the development server:
  ```bash
  bun run dev
  ```
  Opens at `http://localhost:3000` (or `$PORT`).

- Add API routes in `worker/userRoutes.ts` (auto-reloads in dev).

- Build for production:
  ```bash
  bun run build
  ```

## 📚 Usage

### Frontend Development

- Edit pages in `src/pages/`.
- Use shadcn/ui components from `@/components/ui/*`.
- API calls go to `/api/*` (proxied to Worker).
- Theme toggle and error boundaries are pre-configured.

### Backend Development (Worker)

- Add routes in `worker/userRoutes.ts`:
  ```typescript
  app.get('/api/test', (c) => c.json({ success: true }));
  ```
- Custom Durable Objects or KV via `Env` interface in `worker/core-utils.ts`.

### Example API Call (from React)

```typescript
const { data } = useQuery({
  queryKey: ['test'],
  queryFn: () => fetch('/api/test').then(res => res.json())
});
```

## ☁️ Deployment

Deploy to Cloudflare Workers with a single command:

```bash
bun run deploy
```

This builds the React app, uploads assets, and deploys the Worker.

**[![Deploy to Cloudflare](https://deploy.workers.cloudflare.com/button)](https://deploy.workers.cloudflare.com/?url=https://github.com/Apexcode-f/cybersankofa-ghana-past-questions-archive)**

### Post-Deployment

- Custom domain: `wrangler pages deploy` or Workers binding.
- Environment vars: `wrangler secret put KEY`.
- Type generation: `bun run cf-typegen`.
- Preview: `wrangler deploy --dry-run`.

## 🤝 Contributing

1. Fork the repo.
2. Create a feature branch (`bun run dev`).
3. Commit changes (`bun run lint`).
4. Push and open PR.

## 📄 License

MIT License - see [LICENSE](LICENSE) for details.

## 🙌 Support

- [Cloudflare Workers Docs](https://developers.cloudflare.com/workers/)
- [shadcn/ui](https://ui.shadcn.com/)
- Star this repo ⭐ and share!

Built with ❤️ for Cloudflare Developers.