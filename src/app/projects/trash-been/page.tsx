import {
  ActionLinks,
  DeepDive,
  CardGrid,
  CaseStudyHeader,
  CaseStudyShell,
  Figure,
  MediaGrid,
  Section,
} from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import LightboxImage from '@/components/lightbox-image';
import LightboxVideo from '@/components/lightbox-video';
import { projectMetadata } from '@/content/project-helpers';

const slug = 'trash-been' as const;

export const metadata = projectMetadata(
  slug,
  'Solo Unity platformer built in one week for a Breda application: collect trash to restore a polluted city, unlock movement upgrades and keep your momentum.'
);

const glance = [
  { label: 'My role', value: 'Solo designer and developer' },
  { label: 'Timeframe', value: 'One week, from concept to playable build (May 2022)' },
  { label: 'Built with', value: 'Unity visual scripting, Blender, WebGL' },
  { label: 'Result', value: 'A complete playable build, submitted on time; it helped secure my acceptance to Breda' },
] as const;

const loop = [
  { title: 'Core loop', body: 'Run and jump through a polluted city, collecting trash bags to clean each zone.' },
  { title: 'Progression', body: 'As the city gets cleaner it shifts from grim to vibrant, and you earn speed and jump upgrades.' },
  { title: 'Pressure', body: 'Enemy "globs" slow your momentum and force cleaner routes.' },
];

export default function TrashBeenPage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={
          <p>
            I built a platformer for my Breda application where each trash bag you collect helps bring colour back to the city.
          </p>
        }
        actions={<ActionLinks links={[{ href: 'https://gogo81.itch.io/trash-been', label: 'Play in the browser (itch.io)', primary: true }]} />}
        hero={
          <div className="aspect-video">
            <LightboxVideo
              embedUrl="https://www.youtube.com/embed/zCdPRazVHYM"
              thumbnailUrl="https://img.youtube.com/vi/zCdPRazVHYM/maxresdefault.jpg"
              title="Trash Been live demo walkthrough"
              className="h-full w-full object-cover"
              roundedClassName="rounded-none"
            />
          </div>
        }
        heroCaption="Live demo walkthrough."
        glance={glance}
      />

      <CaseStudyBody>
        <Section id="game" title="The game">
          <CardGrid items={loop} />
        </Section>

        <Section
          id="process"
          title="Jumping past the gate"
          intro={<p>A tester jumped over a zone gate and flew up into the air. I added collision above the gate to close the shortcut and stop the launch. I also retopologised assets in Blender to keep the WebGL build light.</p>}
        >
          <DeepDive summary="Gameplay map and QA notes">
            <MediaGrid>
              <Figure caption="Gameplay and systems mind map.">
                <LightboxImage src="/images/TB_MindMap.png" alt="Trash Been gameplay and systems mind map" width={1400} height={900} className="h-auto w-full" roundedClassName="rounded-none" />
              </Figure>
              <Figure caption="QA and testing notes.">
                <LightboxImage src="/images/TB_QA.png" alt="Trash Been QA and testing notes" width={1400} height={900} className="h-auto w-full" roundedClassName="rounded-none" />
              </Figure>
            </MediaGrid>
          </DeepDive>
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
