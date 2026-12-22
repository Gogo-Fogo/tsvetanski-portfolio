import {
  ActionLinks,
  BulletList,
  CardGrid,
  CaseStudyHeader,
  CaseStudyShell,
  DeepDive,
  Figure,
  MediaGrid,
  Prose,
  Section,
  Split,
} from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import DocViewer from '@/components/doc-viewer';
import type { DocOutlineItem, DocPage } from '@/components/doc-viewer';
import LightboxImage from '@/components/lightbox-image';
import LightboxLocalVideo from '@/components/lightbox-local-video';
import LightboxVideo from '@/components/lightbox-video';
import { projectMetadata } from '@/content/project-helpers';

const slug = 'birdwatching' as const;

export const metadata = projectMetadata(
  slug,
  'Unity 6 VR prototype about photographing birds: camera capture, species detection, star-rated field-guide progress, backpack tools, a feeding stick and comfort settings.'
);

const IMG = '/images/projects/birdwatching';
const DOCS = '/documents/projects/birdwatching/dev-logs';

const glance = [
  { label: 'My role', value: 'Camera capture, bird detection and scoring, field-guide progress, backpack tools, comfort settings and builds' },
  { label: 'Team', value: 'Three-person student team with Felix Chughtai and Talulla Allen' },
  { label: 'Built with', value: 'Unity 6, C#, URP, XR Interaction Toolkit, OpenXR, XR Hands' },
  { label: 'Status', value: 'Playable on PCVR. Standalone Quest build in development.' },
] as const;

const toc = [
  { id: 'loop', label: 'Camera to field guide' },
  { id: 'systems', label: 'Using the tools in VR' },
  { id: 'playtests', label: 'Playtests and showcase' },
  { id: 'logs', label: 'Dev logs and documents' },
];

const cameraPipeline = [
  'Pull the trigger to save a PNG of the view through the camera.',
  'The camera casts rays into the scene. If several birds qualify, the highest scoring one gets the photo.',
  'Framing, visibility, distance and how much of the view the bird fills all count toward a rating of 1–4 stars.',
  'The book shows the photo, species and stars. It saves your best and latest ratings separately.',
];

const systems = [
  {
    title: 'Backpack tools',
    body: 'Camera, book and feeding stick stowed on the body: shoulder retrieval, stow anchors, haptics, outlines and a right-shoulder camera summon.',
  },
  {
    title: 'Feeding stick',
    body: 'A held perch that attracts one bird, holds it briefly, then releases it before a cooldown.',
  },
  {
    title: 'Comfort settings',
    body: 'In-headset menu for movement, turning, vignette, credits and FPS, applied live. Controllers first, with a hand-tracking fallback.',
  },
];

const implementedSlice = [
  'Seven species: Robin, Blue Jay, Cardinal, Chickadee, Sparrow, Gold Finch and Crow.',
  'Nine bingo-book slots, including variants where the source art supports them.',
  'Saved photo and progress data, with migration for older saves.',
  'Low-poly forest with baked lighting, wind shaders, outlines and in-game credits.',
  'Still rough: bird materials and shaders, and some backpack and camera alignment.',
];

const stack = [
  'Unity 6000.3.10f1, C#, Universal Render Pipeline 17.3.0.',
  'XR Interaction Toolkit 3.3.1, OpenXR 1.16.1, XR Hands 1.7.3, Oculus XR 4.5.2.',
  'Dynamic Photo Camera Mini, adapted into a VR-held camera with live preview and PNG capture.',
  'PCVR/OpenXR, with Android/Quest output through IL2CPP and OpenGL ES 3.2.',
];

const devLogs = [
  { href: `${DOCS}/georgi-devlog-04-photo-camera-and-bingo-book.pdf`, label: 'Dev log 04: camera and field guide (PDF)' },
  { href: `${DOCS}/georgi-devlog-05-controller-hands-and-comfort.pdf`, label: 'Dev log 05: controllers, hands, comfort (PDF)' },
  { href: `${DOCS}/georgi-devlog-06-backpack-inventory-prototype.pdf`, label: 'Dev log 06: backpack prototype (PDF)' },
  { href: `${DOCS}/georgi-devlog-08-camera-summon-outlines-and-backpack-polish.pdf`, label: 'Dev log 08: summon and polish (PDF)' },
];

const buildNotePages: DocPage[] = [
  {
    src: `${IMG}/birdwatching-current-build-note-01.svg`,
    alt: 'Birdwatching VR build note summarising the playable prototype',
    width: 1400,
    height: 1000,
    caption: 'Build snapshot, based on the Unity project, the exhibit Q&A and my dev logs.',
  },
  {
    src: `${IMG}/birdwatching-current-build-note-02.svg`,
    alt: 'Birdwatching VR camera and bingo system note',
    width: 1400,
    height: 1000,
    caption: 'Camera capture, bird detection, scoring, saving and the bingo-book loop.',
  },
  {
    src: `${IMG}/birdwatching-current-build-note-03.svg`,
    alt: 'Birdwatching VR interaction and platform note',
    width: 1400,
    height: 1000,
    caption: 'Backpack tools, feeding stick, comfort menu, hand fallback and Quest/PCVR support.',
  },
];

const buildNoteOutline: DocOutlineItem[] = [
  { heading: 'Build snapshot', pageIndex: 0 },
  { heading: 'Camera and bingo', pageIndex: 1 },
  { heading: 'Interaction layer', pageIndex: 2 },
];

const deckPages: DocPage[] = [
  { file: 'birdwatching-slide-01-cover.png', alt: 'Cover slide naming the game and the three-person team', caption: 'Cover slide.' },
  { file: 'birdwatching-slide-02-description.png', alt: 'Description slide: a field biologist with a camera and feeding stick', caption: 'The pitch: a field biologist studying birds with a camera and feeding stick.' },
  { file: 'birdwatching-slide-04-art-style.png', alt: 'Art-style slide with low-poly references and a mood board', caption: 'Low-poly art references, chosen for readable VR silhouettes and a student scope.' },
  { file: 'birdwatching-slide-06-mechanics.png', alt: 'Mechanics slide: camera, feeding, currency and bingo book', caption: 'Original mechanics. Several are now in the Unity prototype.' },
  { file: 'birdwatching-slide-09-research.png', alt: 'Research slide on render textures and in-world cameras', caption: 'Early research on rendering the viewfinder image.' },
].map((page) => ({ src: `${IMG}/${page.file}`, alt: page.alt, width: 2880, height: 1620, caption: page.caption }));

export default function BirdwatchingPage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={
          <p>
            I adapted a Unity camera for VR so players could photograph a bird and see the shot appear in the field guide in their other hand.
          </p>
        }
        hero={
          <div className="aspect-video">
            <LightboxVideo
              embedUrl="https://www.youtube.com/embed/NpmMcHEXMTE"
              thumbnailUrl="https://img.youtube.com/vi/NpmMcHEXMTE/maxresdefault.jpg"
              title="Birdwatching VR — Developer Breakdown | VR Interaction, Level Design & Demo Day"
              className="h-full w-full object-cover"
              roundedClassName="rounded-none"
            />
          </div>
        }
        heroCaption="Developer breakdown of Birdwatching VR: VR interaction, level design and demo-day reactions."
        glance={glance}
      />

      <CaseStudyBody toc={toc}>
        <Section
          id="loop"
          title="Camera to field guide"
        >
          <Split
            media={
              <Figure caption="Unity dev footage of the in-hand field guide: open and closed states, anchored pages and page turning.">
                <LightboxLocalVideo
                  src="/media/birdwatching"
                  poster="/media/birdwatching-poster"
                  title="Bingo book prototype footage, April 15 2026"
                  triggerLabel="Play field-guide footage"
                  className="aspect-video h-auto w-full object-contain"
                  roundedClassName="rounded-none"
                />
              </Figure>
            }
          >
            <ol className="grid gap-2 pl-5" style={{ listStyle: 'decimal' }}>
              {cameraPipeline.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </Split>
        </Section>

        <Section id="systems" title="Using the tools in VR">
          <CardGrid items={systems} />
          <DeepDive summary="What's in the current build, and the stack">
            <Prose>
              <h3>Implemented slice</h3>
            </Prose>
            <BulletList items={implementedSlice} />
            <Prose>
              <h3>Stack</h3>
            </Prose>
            <BulletList items={stack} />
          </DeepDive>
        </Section>

        <Section
          id="playtests"
          title="Playtests and showcase"
          intro={
            <>
              <p>
                We demoed Birdwatching VR at the IGDA® Baltimore showcase at the University of Baltimore, alongside other student projects. It
                tested onboarding, controls and comfort: did people know what to do without us hovering?
              </p>
              <p>
                Earlier tests were less graceful. If birds looked grabbable, people tried to grab them, or bonk them with the book. We tightened
                the grab flags so the game reads as observation, not bird harassment.
              </p>
            </>
          }
        >
          <MediaGrid>
            <Figure caption="Live headset demo at the IGDA® Baltimore showcase.">
              <LightboxImage
                src={`${IMG}/birdwatching-igda-showcase-demo-01.jpeg`}
                alt="Birdwatching VR headset demo at the IGDA Baltimore showcase"
                width={1024}
                height={768}
                className="h-auto w-full"
                roundedClassName="rounded-none"
              />
            </Figure>
            <Figure caption="Our demo area, with attendees watching and playing.">
              <LightboxImage
                src={`${IMG}/birdwatching-igda-showcase-demo-02.jpeg`}
                alt="Birdwatching VR demo area at the IGDA Baltimore showcase"
                width={1024}
                height={768}
                className="h-auto w-full"
                roundedClassName="rounded-none"
              />
            </Figure>
          </MediaGrid>
        </Section>

        <Section id="logs" title="Dev logs and documents">
          <DeepDive summary="Camera, controllers and backpack dev logs (PDF)">
            <ActionLinks links={devLogs} />
          </DeepDive>
          <DeepDive summary="Build notes and the original planning deck">
            <MediaGrid>
              <DocViewer
                title="Current build notes"
                description="Playable slice, camera and bingo loop, interaction layer, platform work and rough edges."
                pages={buildNotePages}
                outline={buildNoteOutline}
              />
              <DocViewer
                title="Original planning deck"
                description="The team's early concept, art direction, mechanics and render-texture research."
                pages={deckPages}
              />
            </MediaGrid>
          </DeepDive>
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
