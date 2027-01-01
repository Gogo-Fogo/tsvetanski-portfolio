import {
  CaseStudyHeader,
  CaseStudyShell,
  DeepDive,
  Figure,
  MediaGrid,
  Prose,
  Section,
} from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import DocViewer from '@/components/doc-viewer';
import type { DocPage } from '@/components/doc-viewer';
import LightboxImage from '@/components/lightbox-image';
import LightboxLocalVideo from '@/components/lightbox-local-video';
import { projectMetadata } from '@/content/project-helpers';

const slug = 'prince-of-persia-warrior-within-mod' as const;

export const metadata = projectMetadata(
  slug,
  'Solo Slay the Spire 2 character mod in Godot/C#: Medallion of Time rewinds, a Sand economy, Dahaka escape pressure, custom audio and presentation.'
);

const glance = [
  { label: 'My role', value: 'Solo design, C# gameplay code, art integration and audio' },
  { label: 'Built with', value: 'Godot 4.5.1, .NET 9 and Harmony' },
  { label: 'Mod target', value: 'Slay the Spire 2' },
  { label: 'Build', value: 'Playable character with a separate escape encounter' },
] as const;

const toc = [
  { id: 'rewind', label: 'Restoring a turn' },
  { id: 'dahaka', label: 'The cost of rewinding' },
  { id: 'art', label: 'Art and sound' },
  { id: 'scope', label: 'Build notes' },
];

const imageBase = '/images/projects/prince-of-persia-warrior-within-mod';

const currentGameplayVideo = {
  src: '/media/prince',
  poster: '/media/prince-before',
  title: 'Prince of Persia gameplay trailer — combat, rewind and the Dahaka escape',
};

const evidencePages: DocPage[] = [
  {
    src: `${imageBase}/pop-doc-20260505-01.png`,
    alt: 'May 2026 build summary',
    width: 1224,
    height: 1584,
    caption: 'May build against Slay the Spire 2 v0.103.2 and BaseLib v3.1.0.',
  },
  {
    src: `${imageBase}/pop-doc-20260505-02.png`,
    alt: 'Rewind and Dahaka system notes',
    width: 1224,
    height: 1584,
    caption: 'What each checkpoint restores and how the chase advances.',
  },
  {
    src: `${imageBase}/pop-doc-20260505-03.png`,
    alt: 'Character and interface production notes',
    width: 1224,
    height: 1584,
    caption: 'Puppet layers, UI, audio and video overlays.',
  },
];

const buildDocuments = [
  {
    title: 'Build Snapshot',
    description: 'What the playable slice contains, what is current, and what is still pre-release.',
    pages: [evidencePages[0]],
    outline: [{ heading: 'Build Snapshot', pageIndex: 0 }],
  },
  {
    title: 'Rewind and the Dahaka',
    description: 'Combat rewind repair, Sand cost, chase pressure, and the escape takeover loop.',
    pages: [evidencePages[1]],
    outline: [{ heading: 'Systems', pageIndex: 0 }],
  },
  {
    title: 'Art and UI',
    description: 'Sprite cuts, matte cleanup, ComfyUI disclosure, UI bakes, audio, and video presentation.',
    pages: [evidencePages[2]],
    outline: [{ heading: 'Pipeline', pageIndex: 0 }],
  },
];

export default function PrinceOfPersiaModPage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={<p>I built a Slay the Spire 2 mod where each rewind restores a combat checkpoint and brings the Dahaka closer.</p>}
        hero={
          <LightboxLocalVideo
            src={currentGameplayVideo.src}
            poster={currentGameplayVideo.poster}
            title={currentGameplayVideo.title}
            triggerLabel="Play trailer"
            className="aspect-video h-auto w-full object-contain"
            roundedClassName="rounded-none"
          />
        }
        heroCaption="Watch the Prince rewind two turns, then escape the Dahaka. The chase footage comes from an earlier build."
        glance={glance}
      />

      <CaseStudyBody toc={toc}>
        <Section id="rewind" title="Restoring a turn">
          <MediaGrid>
            <Figure caption="Before the rewind. The Fabricator has three summons and the Prince has 46 HP.">
              <LightboxImage src="/media/prince-before" alt="Prince at 46 HP facing the Fabricator and its three summoned enemies" width={1600} height={900} className="h-auto w-full" roundedClassName="rounded-none" />
            </Figure>
            <Figure caption="Two turns back. The summons are gone and the Prince is back at 75 HP.">
              <LightboxImage src="/media/prince-after" alt="Prince at 75 HP facing the Fabricator alone after the rewind" width={1600} height={900} className="h-auto w-full" roundedClassName="rounded-none" />
            </Figure>
          </MediaGrid>
          <Prose>
            <p>
              I could put a card back in the right pile and still leave it floating over the hand.
              The UI held on to the old card holder and drag state. I cleared the drag, registered
              generated cards with the combat system again and rebuilt the hand around the restored cards.
            </p>
            <p>
              I take a snapshot at the start of combat and at the start of each turn. To bring an enemy
              back after a death or split, I also restore its next move, its powers and who owns them.
              The checkpoint includes summons and relic counters.
            </p>
          </Prose>
        </Section>

        <Section id="dahaka" title="The cost of rewinding">
          <Figure caption="In the escape encounter, the Dahaka pursues the Prince from the left.">
            <LightboxImage src="/media/prince-escape" alt="The Dahaka behind the Prince in the escape encounter, with the Prince looking back toward it" width={1600} height={900} className="h-auto w-full" roundedClassName="rounded-none" />
          </Figure>
          <Prose>
            <p>
              Kills and cards earn Sand that carries between rooms. Wind Back spends it to rewind one, two or three turns.
              The Dahaka keeps the ground it gained. When the meter fills, a fight can become an escape.
              Escape cards open up the distance while the Dahaka closes in.
            </p>
          </Prose>
        </Section>

        <Section id="art" title="Art and sound">
          <Prose>
            <p>
              I cleaned the mattes in Silhouette and cut the Prince and the Dahaka into layers so I could
              animate the hair, arms and tentacles separately. I tied the Medallion display to the Sand count
              and switched music and voice cues when the chase began.
            </p>
          </Prose>
          <DeepDive summary="Puppet layers and ComfyUI-assisted source art">
            <MediaGrid>
              <Figure caption="Body, hair, weapon arms and sash layers in version 15.">
                <LightboxImage src={`${imageBase}/prince-puppet-v15-layer-contact-sheet.png`} alt="Prince puppet layer contact sheet" width={1500} height={1100} className="h-auto w-full" roundedClassName="rounded-none" />
              </Figure>
              <Figure caption="Matte cleanup in Silhouette (Mask ML / Matte Assist) after ComfyUI-assisted source generation.">
                <LightboxImage src={`${imageBase}/dahaka-silhouette-mask-pipeline-20260505.png`} alt="Silhouette matte setup for Dahaka art" width={1713} height={1374} className="h-auto w-full" roundedClassName="rounded-none" />
              </Figure>
            </MediaGrid>
          </DeepDive>
        </Section>

        <Section id="scope" title="Build notes">
          <DeepDive summary="May 2026 build, rewind logic and art process">
            <MediaGrid columns={3}>
              {buildDocuments.map((document) => (
                <DocViewer key={document.title} title={document.title} description={document.description} pages={document.pages} outline={document.outline} />
              ))}
            </MediaGrid>
          </DeepDive>
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
