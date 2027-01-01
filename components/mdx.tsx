import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Step, Steps } from 'fumadocs-ui/components/steps';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import type { MDXComponents } from 'mdx/types';
import { Previews } from './previews';
import { HudDetails, HudGauges, HudHero, HudShot } from './hud-previews';
import { TerritoriesBoxes, TerritoriesHero, TerritoriesShapes, TerritoriesShot } from './territories-previews';
import { ResourceGrid } from './hub';

export function getMDXComponents(components?: MDXComponents) {
  return { ...defaultMdxComponents, Steps, Step, Tabs, Tab, Previews, HudHero, HudGauges, HudDetails, HudShot, TerritoriesHero, TerritoriesBoxes, TerritoriesShapes, TerritoriesShot, ResourceGrid, ...components } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;
