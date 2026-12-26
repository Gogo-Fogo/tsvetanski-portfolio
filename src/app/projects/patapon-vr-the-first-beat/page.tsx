import {
  ActionLinks,
  CardGrid,
  CaseStudyHeader,
  CaseStudyShell,
  DeepDive,
  Figure,
  MediaGrid,
  Prose,
  Section,
} from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import LightboxImage from '@/components/lightbox-image';
import LightboxLocalVideo from '@/components/lightbox-local-video';
import { getProject, projectMetadata } from '@/content/project-helpers';

const slug = 'patapon-vr-the-first-beat' as const;
const IMG = '/images/projects/patapon-vr';
const GDD_PDF = '/documents/projects/patapon-vr-the-first-beat/patapon-vr-the-first-beat-gdd-v2-4.pdf';

export const metadata = projectMetadata(
  slug,
  'Work-in-progress VR rhythm-strategy prequel to Patapon in Rust and Bevy: playable greybox vertical slice, medium-fidelity Blender pitch trailer, custom shaders and GDD v2.4.'
);

const glance = [
  { label: 'My role', value: 'Solo project: design, lore, Rust/Bevy architecture and 3D art pipeline' },
  { label: 'Built with', value: 'Rust, Bevy, OpenXR, Firewheel audio and Blender' },
  { label: 'Target', value: 'PCVR primary (90–144 Hz OpenXR) and Meta Quest 3, plus desktop fallback' },
  { label: 'Status', value: 'In development — playable greybox vertical slice (not tried in a headset yet), pitch trailer and GDD v2.4' },
] as const;

const toc = [
  { id: 'build', label: 'Playable slice' },
  { id: 'art', label: 'Trailer, cast & shaders' },
  { id: 'design', label: 'Design & GDD v2.4' },
];

const currentBuild = [
  {
    title: 'Playable vertical slice',
    body: 'Opening Ritual of the Pact, a three-wave march through the Whispering Woods, all five drum commands with Fever, the three-phase Valor boss fight (wolf host to exposed spirit) and the result screen.',
  },
  {
    title: 'Audio-clock timing',
    body: 'Song time comes from the Firewheel audio clock at 120 BPM rather than frame counts. Pure Rust beat and sim crates keep timing and battle rules deterministic under cargo test.',
  },
  {
    title: 'VR comfort laws',
    body: 'Squads hop on the beat while the chariot follows on a fixed-ramp constant-velocity glide. No camera bob, tilt, shake, full-screen flashes or hit-stop on the player rig; drum haptics stay under 100 ms.',
  },
  {
    title: 'Not tried in a headset yet',
    body: 'In-game models are procedural greybox stand-ins and the slice has only been tested on desktop and with automated simulated drummers so far. First Quest 3 / PCVR headset playtest is next.',
  },
];

const sliceShots = [
  {
    file: 'slice-march',
    alt: 'Playable greybox vertical slice in Bevy showing four waist-high drums on the chariot deck, command board on the left, and Patapon squads marching into the Whispering Woods',
    caption: 'Whispering Woods march: four drums on the chariot deck, command board and Tatepon, Yaripon and Yumipon squads.',
  },
  {
    file: 'slice-valor',
    alt: 'Greybox boss encounter in Patapon VR facing Valor, the obsidian wolf host, at the end of the Whispering Woods',
    caption: 'Valor (Archfiend of Wrath) boss encounter before cracking the wolf host.',
  },
  {
    file: 'slice-spirit',
    alt: 'Phase 2 of the Valor boss fight in the greybox slice with the exposed black spirit darting across the battlefield lanes',
    caption: 'Phase 2 spirit exposure: aim the active lane and land three clean strikes to seal it.',
  },
] as const;

const trailerStills = [
  {
    file: 'twin-titans',
    alt: 'Blender render of the Twin Titans, two stone-and-gold war horses harnessed to the Divine Chariot in pouring rain',
    caption: 'The Twin Titans harnessed to the Divine Chariot in the rain.',
  },
  {
    file: 'one-army',
    alt: 'Blender render of flat ink-black round Patapon warriors and red square-helmed Zigoton allies lined up in formation',
    caption: 'Patapon and allied Zigoton ranks in the Patapon 3 opening flat-ink look.',
  },
  {
    file: 'chariot-crossing',
    alt: 'Side view of the winged Divine Chariot and Twin Titans crossing above camp watchtowers and marching ranks',
    caption: 'The Divine Chariot crossing above the marching army.',
  },
] as const;

const design = [
  {
    title: 'Drums, not buttons',
    body: 'Four waist-high drums (PATA, PON, CHAKA, DON) track swept stick-tip velocity above 2.0 m/s so resting hands do nothing. Pointing the drumsticks aims left, centre or right; one-handed mode keeps all four drums.',
  },
  {
    title: 'Acoustic warfare',
    body: 'Static crusts muffle individual drums and kill haptic feedback until you smash them hard (>3.5 m/s). When an Archfiend spirit emerges, the music warps while haptics and eye-pulses keep the beat truthful.',
  },
  {
    title: 'Three-act roguelite',
    body: 'Branching runs across the Whispering Woods, Sunken Dunes and The Shattered Choir. Prime Patapolis rebuilds between runs, while Silver, Gold and Black Hoshipon offer grab-and-crush Star-Boons.',
  },
  {
    title: 'Seal, don’t kill',
    body: 'Break each Titan host, expose the Vanta Black spirit and slam it into the Chariot’s Sealing Vessel. Every sealed Archfiend unlocks a Vessel Resonance bonus paired with a Sin tradeoff.',
  },
];

const commands = [
  ['March', 'Pata · Pata · Pata · Pon'],
  ['Attack', 'Pon · Pon · Pata · Pon'],
  ['Defend', 'Chaka · Chaka · Pata · Pon'],
  ['Charge', 'Don · Don · Chaka · Chaka'],
  ['Miracle (Fever)', 'Don · Don-Don · Don-Don'],
];

const roadmap = [
  { title: '1. Rhythm core', body: 'OpenXR rig, Firewheel 120 BPM clock, swept four-drum input, comfort glide and desktop fallback (built; pending headset M1 gate).' },
  { title: '2. Greybox slice', body: 'Opening, three-wave Ah-Ooh fight, five commands with Fever, three-phase Valor boss and deterministic tests (playable in greybox).' },
  { title: '3. Headset & art', body: 'First Quest 3 / PCVR headset playtest, strike-force tuning, production Blender models and multi-stem call-and-response chants.' },
  { title: '4. Full campaign', body: 'Prime Patapolis hub, Mater evolutions, Vessel Resonance and three anchor bosses (Valor, Earnestness and King Ighl).' },
];

export default function PataponVrPage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={
          <p>
            A VR prequel to Patapon in Rust and Bevy: ride the Divine Chariot and physically strike four drums at 120 BPM to lead your army.
          </p>
        }
        actions={
          <ActionLinks
            links={[
              { href: GDD_PDF, label: 'Read GDD v2.4 (PDF)', primary: true },
            ]}
          />
        }
        hero={
          <LightboxLocalVideo
            src="/media/patapon-trailer"
            poster="/media/patapon-trailer-poster"
            title="Patapon VR: The First Beat — medium-fidelity pitch trailer"
            popupCaption="Work-in-progress 3D pitch trailer rendered in Blender (1:45). The playable Rust/Bevy slice below is currently greybox."
            triggerLabel="Watch pitch trailer (1:45)"
            className="aspect-[20/9]"
            roundedClassName="rounded-none"
          />
        }
        heroCaption="Medium-fidelity 3D pitch trailer rendered in Blender (work in progress). The playable Bevy slice below is still greybox."
        glance={glance}
      />

      <CaseStudyBody toc={toc}>
        <Section
          id="build"
          title="Playable slice in Rust and Bevy"
          intro={
            <p>
              I started the project with GDD 1.0 in December 2025, originally planning for Unity. When I moved into implementation I switched to Rust,
              Bevy, OpenXR and Firewheel audio so rhythm timing and battle balance stay deterministic and testable on desktop ahead of the first
              headset pass.
            </p>
          }
        >
          <CardGrid items={currentBuild} columns={2} />
          <MediaGrid columns={3}>
            {sliceShots.map((shot) => (
              <Figure key={shot.file} caption={shot.caption}>
                <LightboxImage
                  src={`${IMG}/${shot.file}.webp`}
                  alt={shot.alt}
                  width={1600}
                  height={900}
                  className="h-auto w-full"
                  roundedClassName="rounded-none"
                />
              </Figure>
            ))}
          </MediaGrid>
        </Section>

        <Section
          id="art"
          title="Pitch trailer, 3D cast and shaders"
          intro={
            <p>
              The visual target is the Patapon 3 opening cinematic: flat ink-black silhouettes with a thin rim light and crisp bevelled
              black-and-white gear standing inside a warm, textured 3D world. Models are proportioned from the original games’ sprite sheets in
              Blender, paired with three diegetic Bevy shader finishes (Firelight, Miracle Glow and Scratchboard).
            </p>
          }
        >
          <MediaGrid columns={3}>
            {trailerStills.map((still) => (
              <Figure key={still.file} caption={still.caption}>
                <LightboxImage
                  src={`${IMG}/${still.file}.webp`}
                  alt={still.alt}
                  width={1600}
                  height={720}
                  className="h-auto w-full"
                  roundedClassName="rounded-none"
                />
              </Figure>
            ))}
          </MediaGrid>
          <Figure caption="Real in-game Bevy shader renders (crates/look): First Mask progression (S0–S3) under Firelight and Miracle Glow, day and night.">
            <LightboxImage
              src={`${IMG}/mask-shaders.webp`}
              alt="Four-stage First Mask progression (S0 to S3) rendered in Bevy under Firelight and Miracle Glow finishes in both night and day lighting"
              width={1500}
              height={1710}
              className="h-auto w-full"
              roundedClassName="rounded-none"
            />
          </Figure>
          <DeepDive summary="3D cast turnarounds and 32-board storyboard">
            <Figure caption="Blender cast review sheet: Front, three-quarter and 90° side views for First Masks (S0–S2), base mesh, Silver Hoshipon and the Twin Titans.">
              <LightboxImage
                src={`${IMG}/cast-turnarounds.webp`}
                alt="Three-view turnaround sheet showing S0, S1 and S2 masks, base body mesh, Silver Hoshipon and Twin Titans war horse"
                width={1080}
                height={2160}
                className="h-auto w-full"
                roundedClassName="rounded-none"
              />
            </Figure>
            <Figure caption="Full 32-board sequence for the 1:45 medium-fidelity pitch trailer.">
              <LightboxImage
                src={`${IMG}/storyboard.webp`}
                alt="Thirty-two frame storyboard sheet covering the entire 1:45 Patapon VR pitch trailer from cave paintings to title card"
                width={2000}
                height={2136}
                className="h-auto w-full"
                roundedClassName="rounded-none"
              />
            </Figure>
          </DeepDive>
        </Section>

        <Section
          id="design"
          title="Design and GDD v2.4"
          intro={
            <p>
              GDD v2.4 (<em>The Legend Who Forgot</em>, December 2026) locks the prequel story, VR comfort rules, acoustic warfare, Sealing Vessel
              progression, Zigoton Exodus desertion arc and trilogy ties.
            </p>
          }
        >
          <ActionLinks
            links={[
              { href: GDD_PDF, label: 'Read full GDD v2.4 (PDF)', primary: true },
            ]}
          />
          <CardGrid items={design} columns={2} />
          <table className="w-full max-w-xl text-left text-sm">
            <caption className="pb-3 text-left">Four beats of call, four beats of army answer at 120 BPM. Pointing the Bachi picks left, centre or right lane.</caption>
            <thead>
              <tr><th scope="col" className="pr-3">Command</th><th scope="col">Drum pattern</th></tr>
            </thead>
            <tbody>
              {commands.map(([name, pattern]) => (
                <tr key={name} className="border-b border-[var(--border)]">
                  <th scope="row" className="py-2 pr-3">{name}</th>
                  <td>{pattern}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <DeepDive summary="Build roadmap">
            <CardGrid items={roadmap} columns={4} />
          </DeepDive>
          <Prose>
            <p>
              My <a href={getProject('gogos-ports').href}>New 3DS port of Patapon<span className="sr-only"> (external site)</span> ↗</a> is a separate project.
            </p>
            <p>
              <small>
                Patapon is © Sony Interactive Entertainment and Japan Studio. This is a personal fan prequel in development for private play and study,
                not affiliated with or endorsed by Sony.
              </small>
            </p>
          </Prose>
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
