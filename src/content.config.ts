import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { GuideFrontmatterSchema } from './components/guides/guideHelpers';

const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: GuideFrontmatterSchema,
});

export const collections = { guides };
