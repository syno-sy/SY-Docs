import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Step, Steps } from 'fumadocs-ui/components/steps';
import type { MDXComponents } from 'mdx/types';
import { Previews } from './previews';
import { ResourceGrid } from './hub';

export function getMDXComponents(components?: MDXComponents) {
  return { ...defaultMdxComponents, Steps, Step, Previews, ResourceGrid, ...components } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;
