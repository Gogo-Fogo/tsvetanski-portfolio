import type { Project } from './projects';

// Keep language names intact. Punctuation between words ("B-360", "Next.js") is a boundary.
function tokens(text: string): string[] {
  return text.normalize('NFKD').toLowerCase().replace(/[\p{M}'’]/gu, '').match(/[\p{L}\p{N}]+(?:\+\+|#)?/gu) ?? [];
}

export function projectKeywords(project: Project) {
  return [
    project.summary,
    project.role,
    project.status,
    ...project.categories,
    ...(project.categories.includes('xr') ? ['simulation'] : []),
    ...project.tags,
    ...(project.searchTerms ?? []),
  ];
}

/** Rank full names and aliases ahead of individual title words, then metadata and prefixes. */
export function searchRank(query: string, title: string, keywords: readonly string[] = []) {
  const words = tokens(query);
  if (!words.length) return 0;
  const name = tokens(title);
  const phrase = words.join(' ');
  if (name.join(' ') === phrase) return 5;
  const aliases = keywords.map(tokens);
  if (words.every((word) => name.includes(word))) return 4;
  if (aliases.some((alias) => alias.join(' ') === phrase)) return 3;
  const all = [...name, ...aliases.flat()];
  if (words.every((word) => all.includes(word))) return 2;
  // Short technical terms must stand alone. In particular "AI" must never match "painting".
  return words.every((word) => all.some((term) =>
    term === word || (word.length >= 3 && term.startsWith(word))
  )) ? 1 : 0;
}

export function searchProjects(projects: Project[], query: string) {
  if (!query.trim()) return projects;
  return projects
    .map((project) => ({ project, rank: searchRank(query, project.title, projectKeywords(project)) }))
    .filter(({ rank }) => rank > 0)
    .sort((a, b) => b.rank - a.rank)
    .map(({ project }) => project);
}
