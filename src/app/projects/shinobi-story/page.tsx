import Link from 'next/link';
import { CaseStudyHeader, CaseStudyShell, Figure, Prose, Section, Split } from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import VideoGrid from '@/components/case-study/video-grid';
import LightboxImage from '@/components/lightbox-image';
import LightboxVideo from '@/components/lightbox-video';
import { getYouTubeVideoStats } from '@/app/youtube';
import { shinobiFilms, videoItem } from '@/content/portfolio-videos';
import { projectMetadata } from '@/content/project-helpers';

const slug = 'shinobi-story' as const;

export const metadata = projectMetadata(
  slug,
  'I moved from player support to animation, live operations and developer mentoring on a Naruto MMORPG built on the WoW 3.3.5 client.'
);

export const revalidate = 3600;

const glance = [
  { label: 'My role', value: 'Player support, animation, content and mentoring from May 2021 to April 2024' },
  { label: 'Technical base', value: 'World of Warcraft 3.3.5 client with custom characters, abilities and combat' },
  { label: 'Game audience', value: '1M+ downloads, 56,000 players and a 16,500-member Discord' },
  { label: 'Game revenue', value: '$110K over the project’s five live years, 2019–2024' },
] as const;

export default async function ShinobiStoryPage() {
  const stats = await getYouTubeVideoStats(shinobiFilms.map(({ id }) => id));
  const [featured, ...moreVideos] = shinobiFilms.map((film) => videoItem(film, stats));

  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={<p>I started in player support on a Naruto MMORPG and went on to animate characters, plan updates and mentor new developers.</p>}
        hero={
          <div className="aspect-video">
            <LightboxVideo {...featured} className="h-full w-full object-cover" roundedClassName="rounded-none" />
          </div>
        }
        heroCaption={`${featured.title}${featured.meta ? ` · ${featured.meta}` : ''}`}
        glance={glance}
      />

      <CaseStudyBody>
        <Section id="what-i-did" title="Animation and developer support">
          <Prose>
            <p>I used my <Link href="/animation">animation training</Link> to create character and ability motions beyond what the base client supported. I also helped new developers debug scripts and review levels.</p>
          </Prose>
          <Figure caption="One environment review, before and after. I checked the lighting, the density of props and whether players could see where to go.">
            <LightboxImage src="/images/SS_BeforeAndAfter.png" alt="Two versions of the same area in Shinobi Story" width={1200} height={900} className="h-auto w-full" roundedClassName="rounded-none" />
          </Figure>
        </Section>

        <Section id="live-ops" title="Running a live game">
          <Split
            media={
              <Figure>
                <LightboxImage
                  src="/images/SS_NewContentStrategy.png"
                  alt="Shinobi Story content planning board"
                  width={1200}
                  height={900}
                  className="h-auto w-full"
                  roundedClassName="rounded-none"
                />
              </Figure>
            }
          >
            <h3>Content planning</h3>
            <p>
              I planned quests, story updates and seasonal events around what new players and veterans could do at each stage of the game.
            </p>
          </Split>
          <Split
            reverse
            media={
              <Figure>
                <LightboxImage
                  src="/images/SS_MarketingCampaign.png"
                  alt="Shinobi Story marketing campaign graphics"
                  width={1200}
                  height={900}
                  className="h-auto w-full"
                  roundedClassName="rounded-none"
                />
              </Figure>
            }
          >
            <h3>Marketing rollouts</h3>
            <p>
              I timed update trailers, event graphics and community announcements around peak player hours.
            </p>
          </Split>
        </Section>

        <Section id="videos" title="More videos">
          <VideoGrid items={moreVideos} />
          <Prose>
            <p>
              I’m building the characters and jutsu for <Link href="/projects/shinobi-story-2">Shinobi Story 2</Link>, which now runs on our team’s own Rust engine.
            </p>
          </Prose>
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
