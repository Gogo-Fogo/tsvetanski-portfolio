import {
  ActionLinks,
  Prose,
  CaseStudyHeader,
  CaseStudyShell,
  DeepDive,
  Figure,
  MediaGrid,
  Section,
} from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import DocViewer from '@/components/doc-viewer';
import type { DocOutlineItem, DocPage } from '@/components/doc-viewer';
import LightboxImage from '@/components/lightbox-image';
import LightboxLocalVideo from '@/components/lightbox-local-video';
import { projectMetadata } from '@/content/project-helpers';

const slug = 'feh-barracks-manager' as const;

export const metadata = projectMetadata(
  slug,
  'Solo-built Fire Emblem Heroes companion app: synced collections, a custom data pipeline, AI export and a portable Windows launcher.'
);

const glance = [
  { label: 'My role', value: 'Solo developer: product design, frontend, data ingestion, releases and launcher packaging' },
  { label: 'Built with', value: 'Next.js 16, React 19, Supabase, a custom Game8/Fandom pipeline, GitHub Releases' },
  { label: 'Runs on', value: 'Browser, mobile browser and a portable Windows launcher' },
  { label: 'Scale', value: '1,270 indexed heroes, 5,081 character images and 1,267 quote files (local data set)' },
] as const;

const productScreens = [
  {
    src: '/images/projects/feh-barracks/feh-hero-library.png',
    alt: 'My Heroes grid with filters and the merge, duplicate and build information for each unit',
    width: 1328, height: 1213,
    caption: 'My Heroes library',
  },
  {
    src: '/images/projects/feh-barracks/feh-tavern.png',
    alt: 'Tavern with stage avatars and a friends list',
    width: 1240, height: 1436,
    caption: 'The Tavern shows friends and their avatars.',
  },
  {
    src: '/images/projects/feh-barracks/feh-aether-resort.png',
    alt: 'Aether Resort with mini sprites on a map',
    width: 1200, height: 1250,
    caption: 'In the Aether Resort prototype, selected heroes roam the map.',
  },
  {
    src: '/images/projects/feh-barracks/feh-login-screen.png',
    alt: 'FEH Barracks sign-in form beside character artwork',
    width: 1600, height: 1265,
    caption: 'Sign in to open the same collection on another device.',
  },
];

const evidencePages: DocPage[] = [
  {
    src: '/images/projects/feh-barracks/feh-doc-01.png',
    alt: 'FEH Barracks Manager project summary page',
    width: 1224,
    height: 1584,
    caption: 'Project summary framing the app, pipeline, launcher, and cross-platform usage model.',
  },
  {
    src: '/images/projects/feh-barracks/feh-doc-02.png',
    alt: 'FEH Barracks Manager architecture and scale page',
    width: 1224,
    height: 1584,
    caption: 'Architecture and scale snapshot pulled from the current local project state and supporting notes.',
  },
  {
    src: '/images/projects/feh-barracks/feh-doc-03.png',
    alt: 'FEH Barracks Manager release and maintenance evidence page',
    width: 1224,
    height: 1584,
    caption: 'Release-direction and maintenance evidence based on recent release notes and active roadmap docs.',
  },
];

const evidenceOutline: DocOutlineItem[] = [
  { heading: 'Project Summary', pageIndex: 0 },
  { heading: 'Architecture & Scale', pageIndex: 1 },
  { heading: 'Release Notes', pageIndex: 2 },
];

export default function FehBarracksManagerPage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={<p>I built an unofficial Fire Emblem Heroes collection manager that tracks duplicates, merges and builds across devices.</p>}
        hero={
          <LightboxLocalVideo
            src="/media/feh"
            poster="/media/feh-poster"
            title="FEH Barracks Manager overview"
            triggerLabel="Play FEH Barracks tour"
            className="aspect-video h-auto w-full object-cover"
            roundedClassName="rounded-none"
          />
        }
        heroCaption="Product tour: My Heroes library, Tavern, Aether Resort prototype, cloud sync and local asset bundles."
        glance={glance}
      />

      <CaseStudyBody>
        <Section id="hard-problems" title="Matching heroes across two sources">
          <Prose>
            <p>There’s no official game API. I wrote an importer that reconciles Game8 and Fandom records. Names don’t always match, and pages that load entries as you scroll can leave gaps in the roster.</p>
            <p>A missing or mismatched record matters when someone has already saved merges and duplicates for that hero. I added scheduled imports and reconciliation checks to catch changes in the source data.</p>
          </Prose>
          <Figure caption="The library shows each owned hero’s merges, duplicates and build details.">
            <LightboxImage {...productScreens[0]} className="h-auto w-full" roundedClassName="rounded-none" />
          </Figure>
        </Section>

        <Section id="systems" title="What syncs and what stays local">
          <Prose>
            <p>Supabase stores each player’s collection, notes, favourites and teams. Shipping thousands of character images through the same service would add storage costs. The Windows launcher downloads the artwork in separate release bundles.</p>
            <p id="outcome">The portable Windows launcher installs updates from GitHub Releases. Players can also open their collection in a browser on a phone or computer.</p>
          </Prose>
          <DeepDive summary="Tavern, Aether Resort and sign-in">
            <MediaGrid>
              {productScreens.slice(1).map((screen) => (
                <Figure key={screen.src} caption={screen.caption}>
                  <LightboxImage src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} className="h-auto w-full" roundedClassName="rounded-none" />
                </Figure>
              ))}
            </MediaGrid>
          </DeepDive>
          <DeepDive summary="Architecture and release notes">
            <DocViewer title="FEH Barracks Manager" description="Project summary, architecture and release history." pages={evidencePages} outline={evidenceOutline} />
          </DeepDive>
          <ActionLinks links={[{ href: '/documents/projects/FEH_Barracks/release-notes-v0.4.0.md', label: 'Download v0.4.0 release notes' }]} />
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
