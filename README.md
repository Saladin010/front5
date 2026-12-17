# front5

MORAE storefront web application built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and Lenis.

## Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Cloudflare Deployment

- **Cloudflare Workers (Static Assets / Wrangler)**: preconfigured via `wrangler.jsonc` (`assets.directory: "./dist"`, `not_found_handling: "single-page-application"`).
  - Build command: `npm run build`
  - Deploy command: `npx wrangler deploy`
- **Cloudflare Pages**:
  - Build command: `npm run build`
  - Build output directory: `dist`
  - SPA fallback included at `public/_redirects`
