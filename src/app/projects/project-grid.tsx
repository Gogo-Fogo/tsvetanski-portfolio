import ProjectCard from '@/components/ui/project-card';
import type { Project } from '@/content/projects';
import styles from './projects.module.css';

interface ProjectGridProps {
  projects: Project[];
}

/** Plain list of project cards; rendered on the server as the fallback and by the client index. */
export default function ProjectGrid({ projects }: ProjectGridProps) {
  return (
    <ul className={styles.grid}>
      {projects.map((project, index) => (
        <li key={project.slug}>
          <ProjectCard project={project} variant="grid" headingLevel="h2" priority={index < 3} />
        </li>
      ))}
    </ul>
  );
}
