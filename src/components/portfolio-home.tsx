'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  BrainCircuit,
  ChevronRight,
  Clapperboard,
  Gamepad2,
  LayoutGrid,
  RectangleGoggles,
  Search,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useState } from 'react';
import ContactAction from '@/components/site/contact-action';
import { useCommandPalette } from '@/components/site/command-palette-provider';
import CategoryTabs, { type TabValue } from '@/components/ui/category-tabs';
import ProjectCard, { type ProjectCardData } from '@/components/ui/project-card';
import ui from '@/components/ui/ui.module.css';
import { categories, categoryIds, type Category } from '@/content/categories';
import { education } from '@/content/education';
import { allProjects, projectsIn } from '@/content/project-helpers';
import styles from './portfolio-home.module.css';

/**
 * One lead card plus two smaller ones per tab: the top three of the matching /projects list, so both
 * pages agree (see `allOrder` and `categoryLeads`).
 */
const lenses: Record<TabValue, readonly ProjectCardData[]> = {
  all: allProjects().slice(0, 3),
  xr: projectsIn('xr').slice(0, 3),
  gameplay: projectsIn('gameplay').slice(0, 3),
  tools: projectsIn('tools').slice(0, 3),
  creative: projectsIn('creative').slice(0, 3),
};

/** Phones: every category is a direct way into the full list, with its size up front. */
const categoryIcons: Record<Category['icon'], LucideIcon> = {
  goggles: RectangleGoggles,
  gamepad: Gamepad2,
  brain: BrainCircuit,
  clapperboard: Clapperboard,
};

const browseRows = categoryIds.map((id) => ({
  id,
  href: `/projects?category=${id}`,
  label: categories[id].label,
  description: categories[id].description,
  count: projectsIn(id).length,
  Icon: categoryIcons[categories[id].icon],
}));

const totalProjects = allProjects().length;

/** Follows the open tab: the whole list, or that category with its size. */
function viewAll(tab: TabValue) {
  if (tab === 'all') return { href: '/projects', count: totalProjects, subject: 'projects' };
  return { href: `/projects?category=${tab}`, count: projectsIn(tab).length, subject: `${categories[tab].label} projects` };
}

export default function PortfolioHome() {
  const [activeLens, setActiveLens] = useState<TabValue>('all');
  const { openPalette, preloadPalette } = useCommandPalette();

  const lensProjects = lenses[activeLens];
  const label = activeLens === 'all' ? 'Selected' : categories[activeLens].label;
  const more = viewAll(activeLens);

  return (
    <main className={styles.page}>
      <section className={styles.hero} aria-labelledby="hero-name">
        <div className={styles.heroCopy}>
          <h1 id="hero-name" className={styles.heroName}>
            Georgi <span>Tsvetanski</span>
          </h1>
          <p className={styles.heroRole}>
            <span>Simulation · XR</span> <span className={styles.roleDivider}>· </span><span>Gameplay Systems</span>
          </p>
          <p className={styles.heroLine}>I build VR prototypes and gameplay systems in Unity, Unreal and Rust.</p>
        </div>
        <div className={styles.heroActions}>
          <a href="/resume.pdf" target="_blank" rel="noreferrer" className={ui.buttonPrimary}>
            View Resume
          </a>
          <ContactAction className={ui.buttonSecondary}>Contact Me</ContactAction>
        </div>
        <div className={styles.heroPortrait}>
          <Image
            src="/images/georgi-hero-portrait.webp"
            alt="Georgi Tsvetanski"
            width={863}
            height={745}
            className={styles.heroPortraitImage}
            preload
            unoptimized
          />
        </div>
      </section>

      <h2 className={styles.phoneHeading}>Selected work</h2>

      <div className={styles.tabBar}>
        <CategoryTabs value={activeLens} onChange={setActiveLens} controls="project-panel" />
        <div className={styles.viewAllSlot}>
          <Link href={more.href} className={styles.viewAll}>
            <span>
              See all {more.count}
              <span className="sr-only"> {more.subject}</span>
            </span>
            <ArrowRight aria-hidden="true" size={17} strokeWidth={1.8} />
          </Link>
        </div>
      </div>

      <section id="project-panel" className={styles.panel} aria-label={`${label} projects`}>
        <div key={activeLens} className={styles.grid}>
          {lensProjects.map((project, index) => (
            <ProjectCard
              key={project.title}
              project={project}
              variant={index === 0 ? 'lead' : 'side'}
              priority={index === 0}
            />
          ))}
        </div>
      </section>

      <nav className={styles.browse} aria-labelledby="browse-heading">
        <h2 id="browse-heading" className={styles.phoneHeading}>
          Browse by category
        </h2>
        <ul className={styles.browseList}>
          {browseRows.map(({ id, href, label: rowLabel, description, count, Icon }) => (
            <li key={id}>
              <Link href={href} className={styles.browseRow}>
                <span className={styles.browseIcon} aria-hidden="true">
                  <Icon size={20} strokeWidth={1.6} />
                </span>
                <span className={styles.browseText}>
                  <span className={styles.browseLabel}>{rowLabel}</span>
                  <span className={styles.browseDescription}>{description}</span>
                </span>
                <span className={styles.browseCount}>
                  {count}
                  <span className="sr-only"> projects</span>
                </span>
                <ChevronRight aria-hidden="true" size={18} strokeWidth={1.6} className={styles.browseChevron} />
              </Link>
            </li>
          ))}
          <li>
            <Link href="/projects" className={styles.browseRow}>
              <span className={styles.browseIcon} aria-hidden="true">
                <LayoutGrid size={20} strokeWidth={1.6} />
              </span>
              <span className={styles.browseText}>
                <span className={styles.browseLabel}>All projects</span>
              </span>
              <span className={styles.browseCount}>
                {totalProjects}
                <span className="sr-only"> projects</span>
              </span>
              <ChevronRight aria-hidden="true" size={18} strokeWidth={1.6} className={styles.browseChevron} />
            </Link>
          </li>
        </ul>
        <button
          type="button"
          className={styles.browseSearch}
          onClick={openPalette}
          onPointerEnter={preloadPalette}
          onFocus={preloadPalette}
        >
          <Search aria-hidden="true" size={18} strokeWidth={1.8} />
          Search projects and pages
        </button>
      </nav>

      <Link href="/about#skills" className={styles.eduStrip}>
        <span className={styles.eduLabel}>Education &amp; skills</span>
        <span className={styles.eduDegrees}>
          {education.map((entry) => entry.short).join(' · ')}
        </span>
        <span className={styles.eduCue}>
          Skills map <ArrowRight aria-hidden="true" size={16} strokeWidth={1.6} />
        </span>
      </Link>
    </main>
  );
}
