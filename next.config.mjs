import nextra from 'nextra';

const withNextra = nextra({});

// Static export: `pnpm build` writes plain files to out/ for any static host.
export default withNextra({
  output: 'export',
  trailingSlash: true, // pages as folder/index.html, which every static host serves
  images: { unoptimized: true },
});
