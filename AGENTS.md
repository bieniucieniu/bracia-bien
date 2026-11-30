Static Astro 7 site for Bracia Bien (Polish). No server code, no database, no React.

- Content: `src/content/*.yaml` and `about.md`, schemas in `src/content.config.ts`.
- Gallery: files in `src/assets/gallery/<category>/`, loaded by `src/lib/gallery.ts`; one static page per non-empty category at `/gallery/<category>`.
- Components in `src/components/` are `.astro` with small inline scripts (Slider, PillMenu, ThemeToggle). Keep it JS-light: no UI frameworks.
- Styling: Tailwind 4 via `@tailwindcss/vite`; theme tokens and dark mode in `src/styles/global.css`.
- Images: always `astro:assets` `<Image>` with files from `src/assets/` (optimized at build). Only PDFs live in `public/`.
- Package manager: pnpm. Check with `pnpm typecheck && pnpm build`. Deploy is `wrangler deploy` of `dist/` as static assets (`wrangler.jsonc`).
