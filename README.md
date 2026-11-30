# Bracia Bien

Static website for Bracia Bień (underwear, socks and pyjamas, Kalisz), built with
[Astro](https://astro.build) and Tailwind CSS 4 and served from Cloudflare Workers
Static Assets. There is no database and no admin panel: content is files in this repo.

## Development

```bash
pnpm install
pnpm dev        # http://localhost:4321
pnpm build      # static files in dist/
pnpm preview    # serve dist/ with wrangler, like production
pnpm typecheck
```

## Editing content

| What | Where |
| --- | --- |
| Company details, phone, e-mail, social links | `src/content/company.yaml` |
| Home page slides | `src/content/slides.yaml` + images in `src/assets/slides/` |
| Brands and logos | `src/content/brands.yaml` + `src/assets/logos/` |
| Shops | `src/content/shops.yaml` + `src/assets/shops/` |
| "O nas" text | `src/content/about.md` |
| PDF documents | `src/content/documents.yaml` + files in `public/pdf/` |
| Gallery | drop photos into `src/assets/gallery/<category>/` |
| Gallery categories | `src/content/categories.yaml` (`id` = folder name) |

Gallery captions come from the file name (`03-pizama-damska.jpg` shows as
"pizama damska"; a leading number only sets the order). Images are resized and
converted to WebP at build time, so originals can be large.

The build fails with a clear message if a YAML file has a typo or points at a
missing image.

## Deploy

```bash
pnpm wrangler login
pnpm run deploy
```
