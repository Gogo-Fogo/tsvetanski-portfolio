import Link from 'next/link';
import { ActionLinks, BulletList, CaseStudyHeader, CaseStudyShell, Figure, MediaGrid, Section, Split } from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import VideoGrid from '@/components/case-study/video-grid';
import LightboxImage from '@/components/lightbox-image';
import LightboxVideo from '@/components/lightbox-video';
import { getYouTubeVideoStats } from '@/app/youtube';
import { cpseFilms, videoItem } from '@/content/portfolio-videos';
import { projectMetadata } from '@/content/project-helpers';
import { testudoPostPath } from '@/content/usg-writing';

const slug = 'cpse' as const;

export const metadata = projectMetadata(
  slug,
  'Films, interviews, social content and campaign graphics that helped UMD CPSE show prospective students what the program offers.'
);

export const revalidate = 3600;

const glance = [
  { label: 'Roles', value: 'Digital & Visual Media Specialist (May–Oct 2024); Social Media & Marketing Content Creator (Sep 2023 – May 2024)' },
  { label: 'Organisation', value: 'UMD Cyber-Physical Systems Engineering (CPSE)' },
  { label: 'Work', value: 'Program films, interviews, weekly social content, campaign graphics and intern mentoring' },
  { label: 'Program context', value: 'Enrollment grew from about 6–8 students per semester to roughly three times that during my time there' },
] as const;

const impact = [
  'I planned the interviews, filmed in the field and edited the summer program film. The program hosted a Nobel Prize-winning physicist as a guest.',
  'I ran weekly campaigns and reported on their performance across Instagram, Facebook and YouTube.',
  'I mentored interns, coordinated media coverage at events and bought equipment and supplies.',
];

const assets = [
  { src: '/images/CPSE_FLYER_SummerProgram.jpg', alt: 'CPSE Summer Program flyer', width: 624, height: 800, caption: 'Summer Program flyer: a quick visual introduction to the event.' },
  { src: '/images/CPSE_FactSheet.jpg', alt: 'CPSE program fact sheet', width: 619, height: 800, caption: 'Program fact sheet: key information for prospective students.' },
  { src: '/images/CPSE_MoCoShowArticleHeader.jpg', alt: 'CPSE MoCoShow article header', width: 800, height: 674, caption: 'Article header used to introduce the program to a wider audience.' },
];

export default async function CpsePage() {
  const stats = await getYouTubeVideoStats(cpseFilms.map(({ id }) => id));
  const [featured, ...moreVideos] = cpseFilms.map((film) => videoItem(film, stats));

  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={<p>I filmed interviews, edited program videos and ran social campaigns for the University of Maryland’s Cyber-Physical Systems Engineering program.</p>}
        hero={
          <div className="aspect-video">
            <LightboxVideo {...featured} className="h-full w-full object-cover" roundedClassName="rounded-none" />
          </div>
        }
        heroCaption={`${featured.title}${featured.meta ? ` · ${featured.meta}` : ''}`}
        glance={glance}
      />

      <CaseStudyBody>
        <Section id="videos" title="Faculty interview and Demo Day">
          <VideoGrid items={moreVideos} />
        </Section>

        <Section id="impact" title="Production and campaigns">
          <BulletList items={impact} />
          <ActionLinks links={[{ href: 'https://www.youtube.com/@UMDCPSE', label: 'UMD CPSE YouTube channel' }]} />
        </Section>

        <Section id="graphics" title="Program graphics">
          <MediaGrid columns={2}>
            {assets.map((asset) => (
              <Figure key={asset.src} caption={asset.caption}>
                <LightboxImage src={asset.src} alt={asset.alt} width={asset.width} height={asset.height} sizes="(min-width: 1024px) 420px, 90vw" lightboxMaxWidth={asset.width} className="h-auto w-full" roundedClassName="rounded-none" />
              </Figure>
            ))}
          </MediaGrid>
        </Section>

        <Section id="testudo" title="Testudo at USG">
          <Split media={
            <Figure caption="The finished Testudo outside the USG library.">
              <LightboxImage src="/images/writing/usg/testudo-installed-at-usg.webp" width={1080} height={1440} alt="Painted Testudo on a gold pedestal with a sign inviting students to rub its nose" className="max-h-[28rem] w-full object-contain" roundedClassName="rounded-none" />
            </Figure>
          }>
            <p>I adapted an existing Testudo model for 3D printing and printed it with CPSE. I painted the turtle and invited other students to help finish it.</p>
            <p><Link href={testudoPostPath}>Read my account of the unveiling</Link> or <Link href="/animation#testudo">see the awards dinner photo with Dr. Jermaine F. Williams</Link>.</p>
          </Split>
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
