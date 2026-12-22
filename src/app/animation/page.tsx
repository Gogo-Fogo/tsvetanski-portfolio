import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { DeepDive, Figure, Prose, Section, Split } from '@/components/case-study/case-study';
import cs from '@/components/case-study/case-study.module.css';
import VideoGrid from '@/components/case-study/video-grid';
import LightboxImage from '@/components/lightbox-image';
import { videoItem } from '@/content/portfolio-videos';
import { pageMetadata } from '@/content/project-helpers';
import { testudoPostPath } from '@/content/usg-writing';
import { animationCategories, animationSelected } from '@/app/creative/animation-gallery';
import ArtGallery from '@/app/creative/art-gallery';
import styles from '@/app/creative/creative.module.css';
import ui from '@/components/ui/ui.module.css';

export const metadata = pageMetadata({
  title: 'Animation',
  description: 'Georgi Tsvetanski’s Digital Animation degree work and how its craft carries into game characters, interaction and video production.',
  path: '/animation',
});

const degreeVideos = [
  { id: 'v9rzaW82IU4', title: 'Alien walking animation' },
  { id: 'UfA0f0ih1I8', title: 'Policeman & Bandit' },
  { id: 'bWOdY2UhzWE', title: 'Robot animation' },
  { id: 'lMrWcN3ko-I', title: '25-second pixilation animation' },
  { id: '7hqtDkMbLaQ', title: '45-second animatic' },
  { id: 'hwuUvoTI_JM', title: 'Campaign Nie Mozhem logo animation' },
  { id: 'FtY1ZvEQQM0', title: 'Sketchbook assignment' },
].map((video) => {
  const item = videoItem(video);
  if (video.id === 'UfA0f0ih1I8') item.thumbnailUrl = `https://img.youtube.com/vi/${video.id}/hqdefault.jpg`;
  return item;
});

export default function AnimationPage() {
  return (
    <main className={ui.page}>
      <nav className={styles.jump} aria-label="Breadcrumb"><Link href="/creative">Creative</Link><span aria-hidden="true">/</span><span aria-current="page">Animation</span></nav>
      <h1 className={ui.pageTitle}>Animation</h1>
      <p className={ui.pageLede}>I made these shorts while studying Digital Animation at Montgomery College.</p>

      <div className={cs.body}>
        <Section id="motion" title="Animation shorts">
          <VideoGrid items={degreeVideos.slice(0, 3)} />
          <DeepDive summary="Pixilation, animatic, logo and sketchbook">
            <VideoGrid items={degreeVideos.slice(3)} />
          </DeepDive>
        </Section>

        <Section id="selected" title="Rig, pose and render">
          <ArtGallery pieces={animationSelected} label="selected pieces" curated />
        </Section>

        <Section id="practice" title="Animation for games">
          <Split media={
            <Figure caption="The pug rig I built and animated for Cranky.">
              <LightboxImage src="/images/CRANKY_Animation_Blender_Rigging.png" alt="Cranky pug rig and animation controls in Blender" width={3840} height={2043} sizes="(min-width: 1024px) 600px, 90vw" className="h-auto w-full" roundedClassName="rounded-none" />
            </Figure>
          }>
            <p>I modelled, rigged, textured and animated the pug for our <Link href="/projects/cranky-game-jam">Cranky game jam</Link>.</p>
            <p>On <Link href="/projects/shinobi-story">Shinobi Story</Link> I animated characters and abilities beyond what the original client supported. For <Link href="/projects/shinobi-story-2">the sequel</Link>, I wrote C++ for leaps, dashes and wall runs in our first Unreal version. My teammate Christopher and I are now bringing that movement to our Rust engine.</p>
          </Split>
        </Section>

        <Section id="testudo" title="Testudo at Shady Grove">
          <Prose><p>Montgomery College President Dr. Jermaine F. Williams recognized me at the awards dinner from <Link href="/cpse#testudo">our 3D-printed Testudo project</Link>. He shared this photo with us.</p></Prose>
          <Figure caption="With Montgomery College President Dr. Jermaine F. Williams and fellow students at the Montgomery County Chamber of Commerce Business Awards Dinner.">
            <LightboxImage src="/images/animation/montgomery-college-president-group.jpg" alt="Georgi Tsvetanski with Montgomery College President Jermaine F. Williams and two fellow students at an awards dinner" width={1280} height={923} sizes="(min-width: 1024px) 1000px, 90vw" className="h-auto w-full" roundedClassName="rounded-none" />
          </Figure>
          <Link href={testudoPostPath} className={styles.allLink}>Read about Testudo’s unveiling <ArrowRight aria-hidden="true" size={17} /></Link>
        </Section>

        <Section id="archive" title="Coursework archive">
          {animationCategories.map((category) => (
            <DeepDive key={category.id} summary={`${category.label} (${category.pieces.length})`}>
              <ArtGallery pieces={category.pieces} label={category.label} visible={category.pieces.length} />
            </DeepDive>
          ))}
          <Link href="/creative" className={styles.allLink}>More creative work <ArrowRight aria-hidden="true" size={17} /></Link>
        </Section>
      </div>
    </main>
  );
}
