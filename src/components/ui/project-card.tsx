import { ArrowRight, ArrowUpRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import HoverClip from './hover-clip';
import styles from './ui.module.css';

export interface ProjectCardData {
  title: string;
  href: string;
  summary: string;
  tags: readonly string[];
  card: { src: string; alt: string; position?: string };
  home?: { still?: { src: string; alt: string; position?: string }; clip?: string };
}

interface ProjectCardProps {
  project: ProjectCardData;
  /**
   * lead: large picture with the text below it (first homepage card).
   * side: picture with the text beside it (the two smaller homepage cards).
   * grid: picture on top, text below (lists of many projects).
   * Text never covers the picture, so visitors see the work itself.
   */
  variant?: 'lead' | 'side' | 'grid';
  headingLevel?: 'h2' | 'h3';
  priority?: boolean;
  compactRelated?: boolean;
  sizes?: string;
}

/** The whole card is one link: title, one sentence, at most two tags. */
export default function ProjectCard({
  project,
  variant = 'grid',
  headingLevel: Heading = 'h3',
  priority = false,
  compactRelated = false,
  sizes,
}: ProjectCardProps) {
  const className = variant === 'lead' ? styles.cardLead : variant === 'side' ? styles.cardSide : styles.cardGrid;
  const onHome = variant !== 'grid';
  const still = (onHome && project.home?.still) || project.card;
  const clip = onHome ? project.home?.clip : undefined;
  const external = project.href.startsWith('https://');
  const CardLink = external ? 'a' : Link;
  const defaultSizes =
    variant === 'lead'
      ? '(min-width: 900px) 62vw, 92vw'
      : variant === 'side'
        ? '(min-width: 900px) 20vw, 40vw'
        : '(min-width: 1100px) 30vw, (min-width: 640px) 46vw, 92vw';

  return (
    <CardLink href={project.href} className={compactRelated ? `${className} ${styles.related}` : className}>
      <span className={styles.cardMedia}>
        <Image
          src={still.src}
          alt={still.alt}
          fill
          sizes={sizes ?? defaultSizes}
          className={styles.cardImage}
          style={still.position ? { objectPosition: still.position } : undefined}
          preload={priority}
          unoptimized
        />
        {clip && <HoverClip src={clip} position={still.position} />}
      </span>
      <span className={styles.cardCopy}>
        <Heading className={styles.cardTitle}>
          {project.title}
          {external && (
            <>
              <span className="sr-only"> (external site)</span>
              <ArrowUpRight aria-hidden="true" className="ml-1 inline-block align-baseline" size="0.85em" />
            </>
          )}
        </Heading>
        <span className={styles.cardSummary}>{project.summary}</span>
        <span className={styles.tags}>
          {project.tags.slice(0, 2).map((tag) => (
            <span key={tag} className={styles.tag}>
              {tag}
            </span>
          ))}
        </span>
      </span>
      {!external && !onHome && (
        <span className={styles.cardArrow} aria-hidden="true">
          <ArrowRight size={18} strokeWidth={1.8} />
        </span>
      )}
    </CardLink>
  );
}
