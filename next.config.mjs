import { createMDX } from 'fumadocs-mdx/next';

const withMDX = createMDX();

// Static export: `pnpm build` writes plain files to out/ for any static host.
export default withMDX({
  output: 'export',
  trailingSlash: true, // pages as folder/index.html, which every static host serves
  reactStrictMode: true,
  images: { unoptimized: true },
  // Static hosts serve /phone/ and /hud/ from the index.html in public/; the dev server needs telling.
  ...(process.env.NODE_ENV === 'development' && {
    rewrites: async () => ['phone', 'hud'].map((name) => ({ source: `/${name}/`, destination: `/${name}/index.html` })),
  }),
});
