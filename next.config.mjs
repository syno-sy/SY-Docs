import nextra from 'nextra';

const withNextra = nextra({});

// Static export: `pnpm build` writes plain files to out/ for any static host.
export default withNextra({
  output: 'export',
  trailingSlash: true, // pages as folder/index.html, which every static host serves
  images: { unoptimized: true },
  // Static hosts serve /phone/ from public/phone/index.html; the dev server needs telling.
  ...(process.env.NODE_ENV === 'development' && {
    rewrites: async () => [{ source: '/phone/', destination: '/phone/index.html' }],
  }),
});
