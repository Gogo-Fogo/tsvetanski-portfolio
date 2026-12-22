import {
  ActionLinks,
  CardGrid,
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
import LightboxVideo from '@/components/lightbox-video';
import { projectMetadata } from '@/content/project-helpers';

const slug = 'fallout-level-design' as const;

export const metadata = projectMetadata(
  slug,
  'Fallout 4 Creation Kit level design: third-floor interiors and merge stability on a team-built level, plus the Hall of Idols puzzle chamber.'
);

const falloutDocuments = [
  {
    href: '/documents/projects/fallout-level-design/recruiter/fii-fallout-final-milestone-report.pdf',
    label: 'FII Final Milestone Report',
  },
  {
    href: '/documents/projects/fallout-level-design/recruiter/game-370-milestone-one.pdf',
    label: 'GAME 370 Milestone One (Project Lead)',
  },
  {
    href: '/documents/projects/fallout-level-design/recruiter/game-370-final-project-revised-design.pdf',
    label: 'Revised Design: Hall of Idols',
  },
];

const falloutEvidenceImages = [
  {
    src: '/images/projects/fallout/fallout-page-01.png',
    alt: 'Floating Institute final milestone report opening page',
    width: 1224,
    height: 1584,
    caption: 'Opening section of the milestone report with team contribution breakdown and project scope.',
  },
  {
    src: '/images/projects/fallout/fallout-page-02.png',
    alt: 'Milestone report page describing required techniques and implementation details',
    width: 1224,
    height: 1584,
    caption: 'Technique summary section including Creation Kit implementation notes and integration workflow.',
  },
  {
    src: '/images/projects/fallout/fallout-page-03.png',
    alt: 'Milestone report page with peer challenge notes and team problem-solving',
    width: 1224,
    height: 1584,
    caption: 'Team challenges section — peer accounts of merge conflicts, visual bugs, and shared debugging.',
  },
  {
    src: '/images/projects/fallout/fallout-page-04.png',
    alt: 'Milestone report page focused on technical challenges and project reflection',
    width: 1224,
    height: 1584,
    caption: 'Challenge documentation covering merge stability, runtime issues, and scene optimization efforts.',
  },
  {
    src: '/images/projects/fallout/fallout-page-05.png',
    alt: 'Milestone report page with runtime control strategy and tutorial references',
    width: 1224,
    height: 1584,
    caption: 'Runtime strategy and supporting references used during implementation in the Fallout 4 Creation Kit.',
  },
];

const milestoneOneImages = [
  {
    src: '/images/projects/fallout/initial-design/initial-design-p02-img01.png',
    alt: 'Sun Chamber top-down design layout with platform positions and puzzle flow',
    width: 1534,
    height: 993,
    caption: 'Sun Chamber layout diagram: platforms, trap zones, retrieval objective, and collapse trigger after idol is taken.',
  },
  {
    src: '/images/projects/fallout/milestone-one/milestone-one-p01-img01.png',
    alt: 'Ashen Vale Hall of Idols chamber with statues and lighting',
    width: 2048,
    height: 959,
    caption: 'In-engine composition and encounter-space lighting for the Hall of Idols.',
  },
  {
    src: '/images/projects/fallout/milestone-one/milestone-one-p02-img03.png',
    alt: 'Ashen Vale bridge and statue area during technical iteration',
    width: 1406,
    height: 1085,
    caption: 'Iteration phase showing traversal-blockout and trigger testing around the statue platforms.',
  },
  {
    src: '/images/projects/fallout/milestone-one/milestone-one-p03-img01.png',
    alt: 'Sun Chamber portal-like environment from Milestone One',
    width: 1147,
    height: 532,
    caption: 'Sun Chamber setup used to stage the major transition beat after puzzle completion.',
  },
  {
    src: '/images/projects/fallout/milestone-one/milestone-one-p05-img02.png',
    alt: 'Early terrain sculpt for Ashen Vale jungle exterior',
    width: 1024,
    height: 768,
    caption: 'Early terrain shaping pass for the jungle exterior entrance area (WIP).',
  },
];

const hallOfIdolsRevisedImages = [
  {
    src: '/images/projects/fallout/hall-of-idols/hall-of-idols-p03-img01.png',
    alt: 'Hall of Idols top-down revised layout diagram',
    width: 1385,
    height: 1115,
    caption: 'Revised top-down layout: idol plinths, interact points, and stair route to the Sun Chamber.',
  },
  {
    src: '/images/projects/fallout/hall-of-idols/hall-of-idols-p04-img01.png',
    alt: 'Hall of Idols full Creation Kit scene with object and lighting setup',
    width: 1717,
    height: 1388,
    caption: 'Creation Kit working view showing object lists, scripted placeholders, and lighting pass configuration.',
  },
  {
    src: '/images/projects/fallout/hall-of-idols/hall-of-idols-p01-img01.png',
    alt: 'Hall of Idols chamber scene with illuminated statues and trigger markers',
    width: 2048,
    height: 959,
    caption: 'Puzzle chamber blockout with spotlight-guided statues and traversal staging.',
  },
  {
    src: '/images/projects/fallout/hall-of-idols/hall-of-idols-p02-img01.png',
    alt: 'Close-up of Hall of Idols statue placeholder and spotlight tuning',
    width: 1406,
    height: 1085,
    caption: 'Interactive statue placeholder tuned for rotate-on-activation behavior and readability.',
  },
];

const falloutEvidenceOutline: DocOutlineItem[] = [
  { heading: 'Team Contributions', pageIndex: 0 },
  { heading: 'Required Techniques', pageIndex: 1 },
  { heading: 'Team Challenges', pageIndex: 2 },
  { heading: 'My Challenges', pageIndex: 3 },
  { heading: 'Runtime Strategy', pageIndex: 4 },
];

const falloutLearningReferences = [
  {
    href: 'https://www.youtube.com/watch?v=qaKbOLdzC6-k',
    label: 'Linking Cells Tutorial',
  },
  {
    href: 'https://www.youtube.com/watch?v=ZIWI7jalt9o',
    label: 'Terminals Setup',
  },
  {
    href: 'https://www.youtube.com/watch?v=Ipgx3xmzEaw',
    label: 'Enemy Customization',
  },
  {
    href: 'https://www.youtube.com/watch?v=T_wJhG2zHqw',
    label: 'Navmesh Tutorial',
  },
  {
    href: 'https://geckwiki.com/index.php/Bethsoft_Tutorial_Navmesh',
    label: 'GECK Wiki: Navmesh',
  },
];

const glance = [
  { label: 'My role', value: 'Third-floor level designer and merge support on the team level; project lead on my earlier Milestone One build' },
  { label: 'Team', value: 'Joined an active Fallout 4 mod team mid-project' },
  { label: 'Built with', value: 'Fallout 4 Creation Kit, Blender, NifSkope, B.A.E.' },
  { label: 'Result', value: 'Connected interiors in the merged team build' },
] as const;

const toc = [
  { id: 'team-level', label: 'The Floating Institute' },
  { id: 'hall-of-idols', label: 'Ashen Vale puzzle' },
  { id: 'documents', label: 'Documents' },
];

const challenges = [
  {
    title: 'Duplicate FormIDs',
    body: 'Combining several team cells into one shared file produced duplicate FormID warnings and conflicts that I worked through.',
  },
  {
    title: 'Broken colours and stretching',
    body: 'I traced a major colour and stretch artefact to room-bound and portal conflicts, then rebuilt the setup until it stabilised.',
  },
  {
    title: 'Performance',
    body: 'I cut back the number of NPCs, lights and models in crowded rooms and used load doors between cells.',
  },
];

export default function FalloutLevelDesignPage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={
          <p>
            I designed the third-floor interiors of The Floating Institute and fixed problems that showed up when our Fallout 4 team merged the levels.
          </p>
        }
        hero={
          <div className="aspect-video">
            <LightboxVideo
              embedUrl="https://www.youtube.com/embed/RJU3cFyVeDQ"
              thumbnailUrl="https://img.youtube.com/vi/RJU3cFyVeDQ/maxresdefault.jpg"
              title="The Floating Institute — Fallout 4 Quest Mod | Developer Breakdown (Creation Kit)"
              className="h-full w-full object-cover"
              roundedClassName="rounded-none"
            />
          </div>
        }
        heroCaption="Developer breakdown of The Floating Institute: Creation Kit level design, pipelines and optimization."
        glance={glance}
      />

      <CaseStudyBody toc={toc}>
        <Section
          id="team-level"
          title="The Floating Institute"
          intro={
            <p>
              I joined the team mid-project. I built room variants in the Creation Kit and linked doors to <code>XMarkerHeading</code> markers so players would arrive facing the right way.
              I used <code>coc</code> to jump between cells and check the merged level.
            </p>
          }
        >
          <CardGrid items={challenges} />
        </Section>

        <Section
          id="hall-of-idols"
          title="Ashen Vale and the Hall of Idols"
          intro={
            <p>
              I led this earlier project for our first milestone. The player reaches a dead end.
              Spotlights draw attention to the statues. Rotating the idols reveals stairs to the Sun Chamber.
            </p>
          }
        >
          <MediaGrid>
            {[hallOfIdolsRevisedImages[0], hallOfIdolsRevisedImages[2]].map((image) => (
              <Figure key={image.src} caption={image.caption}>
                <LightboxImage src={image.src} alt={image.alt} width={image.width} height={image.height} className="h-auto w-full" roundedClassName="rounded-none" />
              </Figure>
            ))}
          </MediaGrid>
          <div id="milestone-one">
            <DeepDive summary="Milestone One screenshots">
              <MediaGrid>
                {[...milestoneOneImages, hallOfIdolsRevisedImages[1], hallOfIdolsRevisedImages[3]].map((image) => (
                  <Figure key={image.src} caption={image.caption}>
                    <LightboxImage src={image.src} alt={image.alt} width={image.width} height={image.height} className="h-auto w-full" roundedClassName="rounded-none" />
                  </Figure>
                ))}
              </MediaGrid>
            </DeepDive>
          </div>
        </Section>

        <Section id="documents" title="Documents">
          <ActionLinks links={falloutDocuments.map((document) => ({ href: document.href, label: `${document.label} (PDF)` }))} />
          <DeepDive summary="Milestone report excerpts and tutorials I learned from">
            <DocViewer
              title="Team final milestone report (excerpts)"
              description="Role ownership, technical decisions and runtime strategy from the team's final submission."
              pages={falloutEvidenceImages as DocPage[]}
              outline={falloutEvidenceOutline}
            />
            <ActionLinks links={falloutLearningReferences} />
          </DeepDive>
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
