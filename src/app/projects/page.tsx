import { Suspense } from 'react';
import { allProjects, pageMetadata } from '@/content/project-helpers';
import ui from '@/components/ui/ui.module.css';
import ProjectGrid from './project-grid';
import ProjectsIndex from './projects-index';

export const metadata = pageMetadata({
  title: 'Projects',
  description:
    'Every project by Georgi Tsvetanski: XR simulations, gameplay systems, tools and creative work, with what he built on each.',
  path: '/projects',
});

export default function ProjectsPage() {
  return (
    <main className={ui.page}>
      <h1 className={ui.pageTitle}>Projects</h1>

      {/* Static HTML lists every project; the interactive filter takes over once loaded. */}
      <Suspense fallback={<ProjectGrid projects={allProjects()} />}>
        <ProjectsIndex />
      </Suspense>
    </main>
  );
}
