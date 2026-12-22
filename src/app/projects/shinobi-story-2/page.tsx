import { CardGrid, CaseStudyHeader, CaseStudyShell, DeepDive, Figure, MediaGrid, Prose, Section, Split } from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import LightboxImage from '@/components/lightbox-image';
import LightboxLocalVideo from '@/components/lightbox-local-video';
import { projectMetadata } from '@/content/project-helpers';

const slug = 'shinobi-story-2' as const;

export const metadata = projectMetadata(
  slug,
  'Unreal Engine 5 follow-up to Shinobi Story. I designed and built the character creator UI and wrote the C++ traversal layer: target leaps, tree dashes and wall runs.'
);

const IMG = '/images/projects/shinobi-story-2';

const glance = [
  { label: 'My role', value: 'Co-owner. Sole UI designer and implementer; traversal programmer alongside the team' },
  { label: 'Ownership', value: 'Character creator UI: all mine. Traversal: my C++ layer on top of third-party movement plugins' },
  { label: 'Built with', value: 'Unreal Engine 5, C++ and Blueprints, Mutable character customisation' },
  { label: 'Status', value: 'Early prototype, in development' },
] as const;

const toc = [
  { id: 'creator', label: 'Character creator UI' },
  { id: 'traversal', label: 'Traversal system' },
  { id: 'combat', label: 'Combat sandbox' },
];

const uiDecisions = [
  {
    title: 'Layered parchment',
    body: 'I replaced the 3D card meshes with layers of parchment, brush lettering and ink icons to match the concept art.',
  },
  {
    title: 'Clean cutouts',
    body: 'Frame, rope, cards and the confirm stamp were cut out with a Segment Anything workflow in my local ComfyUI. My export step strips the old white matte from soft edges and keeps thin rope gaps open.',
  },
  {
    title: 'UI materials',
    body: 'Shadows, a gold selection rim, warm grading, worn paper edges and the ground seal are UI materials with small HLSL expressions so they move with the cards.',
  },
];

const traversalLayers = [
  {
    title: 'Third-party base: gravity and surface movement',
    body: "Dynamic-gravity movement from a tutorial-derived plugin, OmniWalk for surface walking, and a marketplace targeting system. I kept these as reference and didn't edit the originals.",
  },
  {
    title: 'My C++: traversal query',
    body: 'USS2TraversalQueryComponent picks the best target from camera aim, WASD intent, distance and actor tags. I can change how surfaces score without editing the character class.',
  },
  {
    title: 'My C++: leap, tree dash, wall run',
    body: 'Separate components for leaping to a validated landing point, chaining tree-to-tree dashes and running along walls. My code moves the collision capsule while the animation controls the pose.',
  },
  {
    title: 'My C++ and Blueprint: feedback',
    body: 'Events like TargetLeapStarted and WallRunEnded let designers attach VFX, camera shake and audio in Blueprint without touching the movement maths.',
  },
];

export default function ShinobiStory2Page() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={
          <p>
            For the Unreal sequel to <a href="/projects/shinobi-story">Shinobi Story</a>, I built the character creator UI and wrote the C++ that picks where a player can land.
          </p>
        }
        hero={
          <LightboxLocalVideo
            src="/media/shinobi-creator"
            poster="/media/shinobi-creator-poster"
            title="Shinobi Story 2 character creator walkthrough"
            triggerLabel="Play the character creator walkthrough"
            className="aspect-[1600/784] h-auto w-full object-cover"
            roundedClassName="rounded-none"
          />
        }
        heroCaption="Walkthrough of the character creator running in Unreal: switching talismans, sliders and options, and rotating the character (53 s, no sound)."
        glance={glance}
      />

      <CaseStudyBody toc={toc}>
        <Section
          id="creator"
          title="Character creator UI"
          intro={
            <p>
              Each paper tag selects a category. The tag swings forward and its controls appear on the banner below.
              The tags originally jumped as they swayed through an angle of just ±0.6°. I turned off pixel snapping on the moving panels so they could move less than a pixel at a time.
            </p>
          }
        >
          <MediaGrid>
            <Figure caption="The approved art target (concept round 2, option 4).">
              <LightboxImage
                src={`${IMG}/character-creator-target.jpg`}
                alt="Talisman fan concept used as the art target"
                width={1561}
                height={1008}
                className="h-auto w-full"
                roundedClassName="rounded-none"
              />
            </Figure>
            <Figure caption="The creator in engine (play-in-editor capture, version 17).">
              <LightboxImage
                src={`${IMG}/character-creator-in-engine.jpg`}
                alt="Shinobi Story 2 character creator in Unreal: hanging parchment talismans, a slider banner and a Confirm Ninja stamp"
                width={863}
                height={487}
                className="h-auto w-full"
                roundedClassName="rounded-none"
              />
            </Figure>
          </MediaGrid>
          <Prose>
            <p>
              I recorded 565 frames in the Unreal editor. Slate widget updates averaged 0.067 ms per frame, while GPU time averaged
              21.085 ms. The preview ran at about 47 FPS. The capture showed steady frame times while the tags moved.
            </p>
            <p>I still need to check controller input and other aspect ratios.</p>
          </Prose>
          <DeepDive summary="Artwork, materials and UI checks">
            <CardGrid items={uiDecisions} />
            <MediaGrid>
              <Figure caption="In engine: the Face page, with previous/next arrows on the shape talismans.">
                <LightboxImage
                  src={`${IMG}/character-creator-face.jpg`}
                  alt="In-engine character creator on the Face page"
                  width={863}
                  height={487}
                  className="h-auto w-full"
                  roundedClassName="rounded-none"
                />
              </Figure>
              <Figure caption="The landing menu (version 19) shares the creator's paper grain and seal.">
                <LightboxImage
                  src={`${IMG}/landing-menu.jpg`}
                  alt="Landing menu with two parchment buttons, Create Your Ninja and Exit"
                  width={863}
                  height={487}
                  className="h-auto w-full"
                  roundedClassName="rounded-none"
                />
              </Figure>
            </MediaGrid>
            <p id="verification">
              Across 19 versions I compared play-mode screenshots with the art target, compiled with warnings as errors
              and checked the log for Blueprint errors.
            </p>
          </DeepDive>
        </Section>

        <Section
          id="traversal"
          title="Traversal system"
          intro={
            <p>
              If I aim at a branch while moving forward, the query scores nearby targets against the camera and movement direction.
              The leap component checks the landing before moving the player.
            </p>
          }
        >
          <CardGrid items={traversalLayers} columns={2} />
          <DeepDive summary="How I split up the movement code">
            <p>
              One component used to handle input, target selection, movement and effects. I separated them so a teammate
              can change the camera shake on landing without editing the code that moves the capsule.
            </p>
          </DeepDive>
        </Section>

        <Section id="combat" title="Combat sandbox">
          <Split
            media={
              <Figure caption="Shadow-clone prototype in an Unreal test level.">
                <LightboxImage
                  src={`${IMG}/shadow-clone-prototype.jpg`}
                  alt="Unreal prototype with the player character and two shadow clones"
                  width={1600}
                  height={900}
                  className="h-auto w-full"
                  roundedClassName="rounded-none"
                />
              </Figure>
            }
          >
            <p>
              In a separate Unreal project I built a shadow-clone ability that spawns AI-controlled copies of the player.
            </p>
          </Split>
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
