import { createFromSource } from 'fumadocs-core/search/server';
import { source } from '@/lib/source';

// Built once into a static file that the search dialog downloads.
export const revalidate = false;
export const { staticGET: GET } = createFromSource(source, { language: 'english' });
