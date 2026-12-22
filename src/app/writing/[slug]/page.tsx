import Link from 'next/link';
import { notFound } from 'next/navigation';
import ui from '@/components/ui/ui.module.css';
import { pageMetadata, SITE_NAME } from '@/content/project-helpers';
import { formatPostDate, testudoPostPath, usgPosts, writingPath, writingTitle } from '@/content/usg-writing';
import styles from '../writing.module.css';

type WritingPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return usgPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: WritingPageProps) {
  const { slug } = await params;
  const post = usgPosts.find((item) => item.slug === slug);
  if (!post) notFound();

  const metadata = pageMetadata({
    title: post.title,
    description: post.excerpt,
    path: `${writingPath}/${post.slug}`,
  });

  return {
    ...metadata,
    openGraph: {
      ...metadata.openGraph,
      type: 'article' as const,
      publishedTime: post.date,
      authors: [SITE_NAME],
    },
  };
}

function ArchiveNote({ slug }: { slug: string }) {
  let note;
  switch (slug) {
    case 'the-hidden-danger-of-taking-photos-during-a-solar-eclipse':
      note = <>For current viewing and photography precautions, follow <a href="https://science.nasa.gov/eclipses/safety/">NASA’s eclipse safety guidance</a>. The student post below does not establish a link between phone use and reported eye injuries.</>;
      break;
    case 'food-impacts-your-mood':
      note = <>The <a href="https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0094715">Guo et al. paper</a> studied beverages and depression risk in older adults. It does not support the quotation about ready-to-eat foods. The finding about probiotics quoted below applied only to participants whose starting mood scores were in the lowest third.</>;
      break;
    case 'winter-is-coming-sleep-yes-please':
      note = <>The example of repeating a word until it loses its meaning oversimplifies why we need sleep. The <a href="https://www.ninds.nih.gov/health-information/public-education/brain-basics/brain-basics-understanding-sleep">NIH guide to sleep</a> explains how the brain stays active during sleep and which questions remain open.</>;
      break;
    case 'lighting-up-cozy-vibes-the-ambiance-of-candles-for-thanksgiving-and-winter':
      note = <>This column gives no source for its comparison of candle waxes. It also calls essential oil diffusers a safer choice. <a href="https://www.anses.fr/en/content/anses-calls-vigilance-concerning-essential-oil-based-sprays-and-diffusers">France’s health agency ANSES</a> reports cases of eye and airway irritation after people used sprays or diffusers at home.</>;
      break;
    case 'testudo-joins-usg':
      note = <>The campus team started with an existing 3D model. I adapted it for printing, printed it with CPSE and painted it with help from other students. <Link href="/cpse#testudo">See the finished Testudo</Link>.</>;
      break;
    default:
      return null;
  }

  return (
    <aside className={styles.archiveNote} aria-label="Editorial note">
      <p><strong>Archive note · <time dateTime="2026-12-20">December 20, 2026</time></strong></p>
      <p>{note}</p>
    </aside>
  );
}

export default async function WritingPostPage({ params }: WritingPageProps) {
  const { slug } = await params;
  const post = usgPosts.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <main className={ui.page}>
      <div className={styles.column}>
        <nav className={styles.pageLinks} aria-label="Breadcrumb">
          <Link href={writingPath}>{writingTitle}</Link>
        </nav>
        <article>
          <header className={styles.articleHeader}>
            <h1 className={ui.pageTitle}>{post.title}</h1>
            <p className={styles.byline}>
              {SITE_NAME} · <time dateTime={post.date}>{formatPostDate(post.date)}</time>
            </p>
            <p className={styles.byline}>Originally published on the USG Student Blog.</p>
          </header>
          <ArchiveNote slug={post.slug} />
          {/* Imported and reviewed offline. The checked-in archive contains only allowlisted markup. */}
          <div className={styles.prose} dangerouslySetInnerHTML={{ __html: post.html }} />
        </article>
        <nav className={`${styles.pageLinks} ${styles.articleNav}`} aria-label="More to read">
          <Link href={writingPath}>All USG blog posts</Link>
          {`${writingPath}/${post.slug}` === testudoPostPath && (
            <Link href="/cpse#testudo">Testudo in my portfolio</Link>
          )}
          {post.slug === 'keep-it-brave-keep-it-bold' && (
            <Link href="/projects/figuresmith">What happened to Figuresmith</Link>
          )}
          {post.slug === 'the-art-of-storytelling-a-final-reflection' && (
            <Link href="/cpse">Watch the CPSE films</Link>
          )}
        </nav>
      </div>
    </main>
  );
}
