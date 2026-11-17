This is an EmDash site -- a CMS built on Astro with a full admin UI.

## Commands

```bash
bun dev              # Start the Astro dev server
npx emdash types      # Regenerate TypeScript types from a running site
```

The admin UI is at `http://localhost:4321/_emdash/admin`.

## Key Files

| File                     | Purpose                                                                            |
| ------------------------ | ---------------------------------------------------------------------------------- |
| `astro.config.mjs`       | Astro config with `emdash()` integration, database, and storage                    |
| `src/live.config.ts`     | EmDash loader registration (boilerplate -- don't modify)                           |
| `seed/seed.json`         | Schema definition + demo content (collections, fields, taxonomies, menus, widgets) |
| `emdash-env.d.ts`        | Generated types for collections (auto-regenerated on dev server start)             |
| `src/layouts/Base.astro` | Base layout with EmDash wiring (menus, search, page contributions)                 |
| `src/pages/`             | Astro pages -- all server-rendered                                                 |

## Skills

Agent skills are in `.agents/skills/`. Load them when working on specific tasks:

- **building-emdash-site** -- Querying content, rendering Portable Text, schema design, seed files, site features (menus, widgets, search, SEO, comments, bylines). Start here.
- **creating-plugins** -- Building EmDash plugins with hooks, storage, admin UI, API routes, and Portable Text block types.
- **emdash-cli** -- CLI commands for content management, seeding, type generation, and visual editing flow.

## Documentation

The EmDash docs are available as an MCP server at `https://docs.emdashcms.com/mcp`. When you need to verify an API, hook, config option, field type, or pattern, call `search_docs` against the live documentation rather than relying on training-data recall. The docs reflect current behaviour; assumptions may not.

This template ships with `.mcp.json`, `.cursor/mcp.json`, and `.vscode/mcp.json` so Claude Code, Cursor, and VS Code auto-discover the docs server. Other tools (OpenCode, Windsurf, etc.) need a manual one-time setup -- see [docs.emdashcms.com/docs-mcp](https://docs.emdashcms.com/docs-mcp).

## Rules

- All content pages must be server-rendered (`output: "server"`). No `getStaticPaths()` for CMS content.
- Image fields are objects (`{ src, alt }`), not strings. Use `<Image image={...} />` from `"emdash/ui"`.
- `entry.id` is the slug (for URLs). `entry.data.id` is the database ULID (for API calls like `getEntryTerms`).
- When Astro's cache is enabled, pass content-query hints to `Astro.cache.set(cacheHint)`. Use the `WithCacheHint` variants for site settings, menus, taxonomies, and widget areas rendered by cached routes.
- Taxonomy names in queries must match the seed's `"name"` field exactly (e.g., `"category"` not `"categories"`).

## This Site

Bracia Bien: wholesale and retail underwear, socks and pyjamas in Kalisz. Polish-language site, migrated from Next.js + UploadThing.

## Pages

| Page    | Path       | What it shows                                                      |
| ------- | ---------- | ------------------------------------------------------------------ |
| Home    | `/`        | Slides, brands, "O nas" page, shops, contact + documents footer    |
| Info    | `/info`    | Company details (`company` entry `dane-firmy`) and map             |
| Gallery | `/gallery` | `products`, filterable by `?kategoria=<category slug>`             |
| Page    | `/[slug]`  | `pages` entries (e.g. `/o-nas`)                                    |

## Schema (see `seed/seed.json`)

- `pages`: `title`, `content` (Portable Text), `image`.
- `slides`, `brands`, `shops`, `documents`, `products`: ordered by `sort_order`.
- `company`: single entry `dane-firmy` with contact and registry data (NIP, REGON, KRS, social links).
- Taxonomy `category` on `products`.
- Single `primary` menu.

The seed only applies to an empty database. After first boot, change schema in the admin (or `npx emdash schema`) and keep `seed/seed.json` in sync with `npx emdash export-seed`.
