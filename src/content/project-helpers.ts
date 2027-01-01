import type { Metadata } from 'next';
import { categories, type CategoryId } from './categories';
import { allOrder, categoryLeads, projects, type Project, type ProjectSlug } from './projects';

export const SITE_URL = 'https://www.tsvetanski.com';
export const SITE_NAME = 'Georgi Tsvetanski';
export const SITE_ROLE = 'Simulation · XR · Gameplay Systems';

export function getProject(slug: ProjectSlug): Project {
  return projects[slug];
}

/** Every listed project, in the site-wide order. */
export function allProjects(): Project[] {
  return allOrder.map((slug) => projects[slug]);
}

/** Projects in a category: its lead projects, then the rest in the site-wide order. */
export function projectsIn(category: CategoryId): Project[] {
  const slugs = new Set([...categoryLeads[category], ...allOrder]);
  return Array.from(slugs, getProject).filter((project) => project.categories.includes(category));
}

// Follow the skill demonstrated on the page. Unlisted projects use the category order.
const connections: Partial<Record<ProjectSlug, readonly ProjectSlug[]>> = {
  'mumosa-crisis-response-vr': ['birdwatching', 'shift-culture-vr', 'ami-research-companion'],
  birdwatching: ['shift-culture-vr', 'vr-drift-simulator', 'mumosa-crisis-response-vr'],
  'shift-culture-vr': ['vr-drift-simulator', 'birdwatching', 'mumosa-crisis-response-vr'],
  'vr-drift-simulator': ['shift-culture-vr', 'birdwatching', 'patapon-vr-the-first-beat'],
  'neighbours-from-hell-vr': ['birdwatching', 'lizard-wizard', 'gogos-ports'],
  'patapon-vr-the-first-beat': ['birdwatching', 'gogos-ports', 'the-signal'],
  'shinobi-story': ['shinobi-story-2', 'cpse', 'lizard-wizard'],
  'shinobi-story-2': ['shinobi-story', 'lizard-wizard', 'mumosa-crisis-response-vr'],
  'shonen-showdown': ['guilty-as-arrr', 'prince-of-persia-warrior-within-mod', 'shogun-flowers-fall-in-blood'],
  'guilty-as-arrr': ['shonen-showdown', 'cranky-game-jam', 'shinobi-story'],
  'prince-of-persia-warrior-within-mod': ['shonen-showdown', 'shinobi-story-2', 'comfyui-production-pipeline'],
  'lizard-wizard': ['shinobi-story-2', 'totally-bugged-out', 'cranky-game-jam'],
  'shogun-flowers-fall-in-blood': ['shonen-showdown', 'feh-barracks-manager', 'prince-of-persia-warrior-within-mod'],
  'bg3-toolkit-modding': ['fallout-level-design', 'horror-vn-kit', 'prince-of-persia-warrior-within-mod'],
  'fallout-level-design': ['bg3-toolkit-modding', 'trash-been', 'shinobi-story'],
  'totally-bugged-out': ['cranky-squirrel-annihilator', 'lizard-wizard', 'trash-been'],
  'cranky-game-jam': ['cranky-squirrel-annihilator', 'guilty-as-arrr', 'figuresmith'],
  'cranky-squirrel-annihilator': ['cranky-game-jam', 'totally-bugged-out', 'trash-been'],
  'trash-been': ['totally-bugged-out', 'cranky-squirrel-annihilator', 'fallout-level-design'],
  'the-signal': ['the-last-paycheck', 'black-dice-engine', 'patapon-vr-the-first-beat'],
  'the-last-paycheck': ['the-signal', 'horror-vn-kit', 'bg3-toolkit-modding'],
  'ami-research-companion': ['protocol-failsafe', 'mumosa-crisis-response-vr', 'horror-vn-kit'],
  'protocol-failsafe': ['ami-research-companion', 'black-dice-engine', 'legion-go-console-dock'],
  'black-dice-engine': ['protocol-failsafe', 'the-signal', 'comfyui-production-pipeline'],
  'feh-barracks-manager': ['tur-workout-tracker', 'shogun-flowers-fall-in-blood', 'shonen-showdown'],
  'tur-workout-tracker': ['feh-barracks-manager', 'ami-research-companion', 'gogos-ports'],
  'horror-vn-kit': ['ami-research-companion', 'the-last-paycheck', 'bg3-toolkit-modding'],
  'comfyui-production-pipeline': ['black-dice-engine', 'prince-of-persia-warrior-within-mod', 'figuresmith'],
  'legion-go-console-dock': ['gogos-ports', 'figuresmith', 'tur-workout-tracker'],
  figuresmith: ['cpse', 'legion-go-console-dock', 'cranky-game-jam'],
  cpse: ['figuresmith', 'shinobi-story', 'comfyui-production-pipeline'],
};

export function nextInCategory(slug: ProjectSlug): Project {
  const category = projects[slug].primaryCategory;
  const match = connections[slug]?.find((id) => id !== slug && projects[id].categories.includes(category));
  if (match) return projects[match];
  const list = projectsIn(category);
  const index = list.findIndex((candidate) => candidate.slug === slug);
  return list[(index + 1) % list.length];
}

export function relatedProjects(slug: ProjectSlug, count = 2): Project[] {
  const category = projects[slug].primaryCategory;
  const candidates = new Set([
    ...connections[slug] ?? [],
    ...projectsIn(category).map((project) => project.slug),
  ]);
  candidates.delete(slug);
  candidates.delete(nextInCategory(slug).slug);
  return Array.from(candidates).slice(0, count).map(getProject);
}

export function categoryLabel(id: CategoryId): string {
  return categories[id].label;
}

interface PageMetadataInput {
  title: string;
  description: string;
  path: string;
}

/** Full metadata for any page, including Open Graph and Twitter blocks (they don't merge). */
export function pageMetadata({ title, description, path }: PageMetadataInput): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url: path,
      siteName: SITE_NAME,
      type: 'website',
      // Page-level openGraph replaces the root block, so the shared card is listed explicitly.
      images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: `${SITE_NAME}: ${SITE_ROLE}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_NAME}`,
      description,
      images: ['/opengraph-image'],
    },
  };
}

/** Metadata for a case study, from the registry. `description` overrides the card summary. */
export function projectMetadata(slug: ProjectSlug, description?: string): Metadata {
  const project = projects[slug];
  return pageMetadata({
    title: project.title,
    description: description ?? project.summary,
    path: project.href,
  });
}
