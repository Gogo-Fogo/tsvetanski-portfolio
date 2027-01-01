import {
  CardGrid,
  CaseStudyHeader,
  CaseStudyShell,
  DeepDive,
  Figure,
  Prose,
  Section,
} from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import LightboxImage from '@/components/lightbox-image';
import LightboxVideo from '@/components/lightbox-video';
import PataponModelViewer from '@/components/patapon-model-viewer';
import { getProject, projectMetadata } from '@/content/project-helpers';

const slug = 'patapon-vr-the-first-beat' as const;
const IMG = '/images/projects/patapon-vr';

export const metadata = projectMetadata(
  slug,
  'I built a custom rhythm and combat engine in Rust on top of Bevy for a first-person Patapon fan game. Watch the cinematic reveal, see four in-engine scenes and inspect the animated models.'
);

const glance = [
  { label: 'My role', value: 'Solo developer across game design, programming and the 3D pipeline' },
  { label: 'Engine', value: 'Custom Rust gameplay engine built on Bevy' },
  { label: 'Platforms', value: 'PC, PC VR and handhelds including SteamOS' },
  { label: 'Build status', value: 'In development. Playable on desktop; headset testing pending.' },
] as const;

const toc = [
  { id: 'sneak-peek', label: 'In-engine captures' },
  { id: 'gameplay', label: 'Custom engine' },
  { id: 'models', label: 'Interactive 3D models' },
];

const captures = [
  {
    file: 'sneak-dodonga',
    alt: 'From behind the chariot drums, Dodonga lunges at the front rank as spears fly toward its head',
    caption: 'Dodonga lunges at the front rank.',
  },
  {
    file: 'sneak-hunt',
    alt: 'A spear in hand and archers on either side, with two animals visible through the grass',
    caption: 'On foot with the archers, waiting in the grass.',
  },
  {
    file: 'sneak-treant',
    alt: 'Shield bearers and spear throwers advance down the jungle road toward the burning Deth Treant',
    caption: 'The center rank pushes toward Deth Treant under the canopy.',
  },
  {
    file: 'sneak-gigantus',
    alt: 'Gigantus looms behind a stone pillar as his sword splits the road and a Patapon flies clear',
    caption: 'Gigantus splits the road with his greatsword.',
  },
] as const;

const engineSystems = [
  {
    title: 'Timing starts in the audio mixer',
    body: 'Firewheel’s sample clock sets the tempo at 120 BPM. Combat advances in 32 fixed ticks per eighth note, so the same timed inputs produce the same fight at different frame rates.',
  },
  {
    title: 'Two Rust crates I can test without Bevy',
    body: 'The beat crate judges strikes and recognizes drum commands. The sim crate applies those commands to the fight. Neither has any VR code, so the same rules can run on a PC, a Steam Deck or a headset, and a full encounter can be tested without opening a game window.',
  },
  {
    title: 'One event per drum hit',
    body: 'Strike detection checks stick speed and waits for the player to lift the stick before the next hit. A single event drives the drum sound, controller pulse and visual feedback.',
  },
  {
    title: 'A steady view from the chariot',
    body: 'The troops move to the beat while the deck stays level. Hits leave the camera and hands live, with controller pulses under 100 ms.',
  },
];

export default function PataponVrPage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={
          <p>
            I built a custom rhythm and combat engine in Rust on top of Bevy for a first-person <em>Patapon</em> fan
            game, in development for PC, PC VR and handhelds including SteamOS. You command the army from the Divine
            Chariot with four drums, with the beat and the fight running on the same audio clock.
          </p>
        }
        hero={
          <div className="aspect-video">
            <LightboxVideo
              embedUrl="https://www.youtube.com/embed/XQo2AWZLcB8"
              thumbnailUrl={`${IMG}/cinematic-reveal.webp`}
              title="PATAPON VR — Cinematic Reveal"
              className="h-full w-full object-cover"
              roundedClassName="rounded-none"
            />
          </div>
        }
        heroCaption="PATAPON VR — Cinematic Reveal."
        glance={glance}
      />

      <CaseStudyBody toc={toc}>
        <Section
          id="sneak-peek"
          title="In-engine captures"
          intro={<p>Four first-person scenes staged in the desktop build. Open any shot to see it at a larger size.</p>}
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {captures.map((capture) => (
              <Figure
                key={capture.file}
                caption={
                  <>
                    {capture.caption}
                    <span className="block">Early prototype capture. The final visuals will differ.</span>
                  </>
                }
              >
                <LightboxImage
                  src={`${IMG}/${capture.file}.webp`}
                  alt={capture.alt}
                  width={2560}
                  height={1440}
                  sizes="(min-width: 1136px) 536px, (min-width: 640px) 50vw, calc(100vw - 2.5rem)"
                  className="h-auto w-full"
                  roundedClassName="rounded-none"
                />
              </Figure>
            ))}
          </div>
        </Section>

        <Section
          id="gameplay"
          title="The custom engine"
          intro={<p>Bevy handles rendering and the app loop. I wrote the timing, input and combat layers, with OpenXR for headset and controller input. The rhythm and battle rules live in plain Rust libraries with no VR code, so the handheld version follows the same rules rather than being a stripped-down spin-off.</p>}
        >
          <CardGrid items={engineSystems} columns={2} />
        </Section>

        <Section
          id="models"
          title="Interactive 3D models"
          intro={<p>These GLB models run in the game. Select <strong>View in 3D</strong> to inspect the mesh and play its animation clips.</p>}
        >
          <PataponModelViewer />
          <DeepDive summary="Shader tests">
            <Figure caption="Three lighting tests on the same mask. I used the bevels to catch light while keeping the broad surfaces flat.">
              <LightboxImage
                src={`${IMG}/mask-shaders.webp`}
                alt="The same mask rendered with three lighting finishes using the custom Bevy shader"
                width={1800}
                height={1012}
                className="h-auto w-full"
                roundedClassName="rounded-none"
              />
            </Figure>
          </DeepDive>

          <Prose>
            <p>
              I also worked on a <a href={getProject('gogos-ports').href}>New 3DS port of Patapon</a>.
            </p>
            <p>
              <small>
                Patapon is © Sony Interactive Entertainment and Japan Studio. This is an unofficial fan project for private play and study.
              </small>
            </p>
          </Prose>
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
