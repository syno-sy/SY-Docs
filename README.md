# SY SmartPhone docs

Documentation for the SY_SmartPhone FiveM resource, built with [Nextra](https://nextra.site) (Next.js), with a live demo of the phone.

- `app/**/page.mdx`: the pages; `app/_meta.js` sets their order in the sidebar
- `public/phone/`: the phone UI built with sample data, shown on the Live demo page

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

## Rebuild the demo after changing the phone UI

From `SY_SmartPhone/web` (PowerShell):

```
$env:NODE_ENV='development'; pnpm exec vite build --mode development --outDir C:/Users/sachu/Github/SY/SY_SmartPhone-docs/public/phone --emptyOutDir
```

Development mode keeps the sample data and the simulator panel that a normal build leaves out.
