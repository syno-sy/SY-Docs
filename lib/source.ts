import { loader } from 'fumadocs-core/source';
import { defineDocs } from 'fumadocs-mdx/macro';

// Compiled by the fumadocs-mdx bundler plugin (createMDX in next.config.mjs).
const docs = defineDocs({ dir: 'content/docs', docs: { async: false } });

export const source = loader({
  baseUrl: '/docs',
  source: docs.toFumadocsSource(),
});
