# SY Docs

Documentation for SY FiveM resources, built with [Fumadocs](https://fumadocs.dev) (Next.js). SY SmartPhone and SY Hud come with a live demo.

- `app/(home)/page.tsx`: the landing page; `content/docs/index.mdx`: the docs index that lists every resource
- `content/docs/<resource>/`: one folder per resource, shown as its own section in the sidebar
- `lib/resources.ts`: the resource cards on the landing page and docs index
- `app/global.css`: the theme, primary colour #fd366e
- `public/phone/`: the phone UI built with sample data, shown on the SmartPhone Live demo page
- `public/hud/`: the same for SY Hud, with its pictures in `public/previews/hud/`
- `public/previews/territories/`: the pictures of SY Territories, which has no live demo

## Add a resource

1. Create `content/docs/<resource>/index.mdx` (its overview) and the other pages beside it, with a `meta.json` for their title and sidebar order.
2. Add the folder to `pages` in `content/docs/meta.json`.
3. Add a card to `lib/resources.ts`.

## Develop

```
pnpm install
pnpm dev        # http://localhost:4446
```

## Build and publish

```
pnpm build      # static site in out/
pnpm start      # serve out/ locally
```

Upload `out/` to any static host (GitHub Pages, Netlify, Cloudflare Pages).

## Rebuild the demos

SY Hud, from `SY_Hud/web`:

```
npm run build:demo -- <path to SY-Docs>/public/hud
```

SY SmartPhone, after changing the phone UI:

From `SY_SmartPhone/web` (PowerShell):

```
$env:NODE_ENV='development'; pnpm exec vite build --mode development --outDir C:/Users/sachu/Github/SY/SY-Docs/public/phone --emptyOutDir
```

Development mode keeps the sample data and the simulator panel that a normal build leaves out.
