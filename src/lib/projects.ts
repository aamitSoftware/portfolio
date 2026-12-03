import { type CollectionEntry, getCollection } from 'astro:content';
import { type Status, TOPICS, type Topic } from '../content.config';

export type Project = CollectionEntry<'projects'>;

export const statusLabel: Record<Status, string> = {
  live: 'Live',
  building: 'Building',
  planned: 'Planned',
  research: 'Research',
  archived: 'Archived',
};

export const topicLabel: Record<Topic, string> = {
  product: 'Products',
  backend: 'Backend & infrastructure',
  ai: 'AI & agents',
  research: 'Research',
};

export { TOPICS };

/** How many projects the home page shows; the rest live on /work. */
export const HOME_LIMIT = 3;
/** Projects per page on /work, so the archive never turns into one long scroll. */
export const PAGE_SIZE = 6;

/** Live work is drawn in register; everything else is drawn out of register. */
export const isInRegister = (status: Status) => status === 'live' || status === 'archived';

export async function getProjects({ featuredOnly = false } = {}) {
  const all = await getCollection('projects');
  return all
    .filter((p) => !featuredOnly || p.data.featured)
    .sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year);
}
