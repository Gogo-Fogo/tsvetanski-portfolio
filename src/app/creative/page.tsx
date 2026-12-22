import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { ActionLinks, DeepDive, Prose, Section } from '@/components/case-study/case-study';
import cs from '@/components/case-study/case-study.module.css';
import VideoGrid from '@/components/case-study/video-grid';
import LightboxVideo from '@/components/lightbox-video';
import ui from '@/components/ui/ui.module.css';
import { getYouTubeVideoStats } from '@/app/youtube';
import { pageMetadata } from '@/content/project-helpers';
import { cpseFilms, pathway, shinobiFilms, videoItem } from '@/content/portfolio-videos';
import { writingPath } from '@/content/usg-writing';
import { animationCategories, animationSelected, animationUiDesign } from './animation-gallery';
import ArtGallery from './art-gallery';
import styles from './creative.module.css';

export const metadata = pageMetadata({
  title: 'Creative',
  description: 'University films, game trailers, character animation, drawings and student writing by Georgi Tsvetanski.',
  path: '/creative',
});

export const revalidate = 3600;

export default async function CreativePage() {
  const [summerProgram, ...otherFilms] = cpseFilms;
  const films = [pathway, ...cpseFilms, ...shinobiFilms];
  const stats = await getYouTubeVideoStats(films.map(({ id }) => id));

  return (
    <main className={ui.page}>
      <h1 className={ui.pageTitle}>Creative</h1>
      <nav className={styles.jump} aria-label="Explore creative work">
        <a href="#video">Films</a>
        <Link href="/animation">Animation &amp; 3D</Link>
        <a href="#illustration">Illustration</a>
        <Link href={writingPath}>Writing</Link>
        <Link id="case-studies" href="/projects?category=creative">Creative projects</Link>
      </nav>

      <div className={cs.body}>
        <Section id="video" title="University films">
          <div className={styles.films}>
            {[pathway, summerProgram].map((film) => (
              <div key={film.id} className={styles.group}>
                <div className="aspect-video">
                  <LightboxVideo {...videoItem(film, stats)} className="h-full w-full object-cover" />
                </div>
                <Prose>
                  <h3>{film.title}</h3>
                  {film === pathway ? (
                    <p>I filmed and edited interviews with alumni and faculty about careers after a communication degree. I led camera work and technical direction with student contributors.</p>
                  ) : (
                    <p>I filmed students and interviews in the field and edited the summer film for <Link href="/cpse">UMD’s Cyber-Physical Systems Engineering program</Link>.</p>
                  )}
                </Prose>
              </div>
            ))}
          </div>
          <DeepDive summary="Shinobi Story trailers, developer tutorial and more CPSE films">
            <VideoGrid items={[...shinobiFilms, ...otherFilms].map((film) => videoItem(film, stats))} />
          </DeepDive>
          <ActionLinks links={[{ href: 'https://www.youtube.com/@georgitsvetanski4061', label: 'My YouTube channel' }]} />
        </Section>

        <Section id="animation" title="Character animation">
          <div className={styles.character}>
            <ArtGallery pieces={animationSelected.slice(0, 1)} label="character rig" curated />
            <Prose>
              <h3>From rig to finished shot</h3>
              <p>See the skeleton, poses and render from my Digital Animation coursework alongside the finished clips.</p>
              <Link href="/animation" className={styles.allLink}>Watch the animation work <ArrowRight aria-hidden="true" size={17} /></Link>
            </Prose>
          </div>
        </Section>

        <Section id="illustration" title="Illustration">
          {animationCategories.filter(({ id }) => id !== '3d').map((category) => (
            <div key={category.id} className={styles.group}>
              <Prose><h3>{category.label}</h3></Prose>
              <ArtGallery pieces={category.pieces} label={`${category.id} pieces`} />
            </div>
          ))}
          {animationUiDesign.length ? (
            <DeepDive summary="Paper interface sketches for MUMOSA">
              <Prose><p>I sketched the <Link href="/projects/mumosa-crisis-response-vr">MUMOSA</Link> scene, incident markers and controller mapping before building the Unreal prototype.</p></Prose>
              <ArtGallery pieces={animationUiDesign} label="sketches" />
            </DeepDive>
          ) : null}
        </Section>

        <Section id="writing" title="Writing" intro={<p>I wrote about science and student life for the Universities at Shady Grove.</p>}>
          <Link href={writingPath} className={styles.allLink}>Read the USG blog archive <ArrowRight aria-hidden="true" size={17} /></Link>
        </Section>
      </div>
    </main>
  );
}
