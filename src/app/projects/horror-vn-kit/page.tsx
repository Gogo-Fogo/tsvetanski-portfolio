import { CardGrid, CaseStudyHeader, CaseStudyShell, Figure, MediaGrid, Section } from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import LightboxImage from '@/components/lightbox-image';
import { projectMetadata } from '@/content/project-helpers';

const slug = 'horror-vn-kit' as const;

export const metadata = projectMetadata(
  slug,
  'A no-code Unity toolkit for branching psychological-horror visual novels, built so a writer could author every scene in the Inspector.'
);

const IMG = '/images/projects/horror-vn-kit';

const glance = [
  { label: 'My role', value: 'Toolkit programmer and tools designer' },
  { label: 'Team', value: 'Eden: writer and artist. Me: toolkit programming and tools design' },
  { label: 'Built with', value: 'Unity 6, C#, TextMeshPro, ScriptableObjects, custom editor drawers' },
  { label: 'Status', value: 'Delivered as a university major project (spring 2026), with a Unity package and a designer’s manual' },
] as const;

const systems = [
  {
    title: 'Character portraits',
    body: 'Characters and conversations are ScriptableObject assets. A character profile holds a list of named emotion portraits, so a writer can add a “Smirk” or a “NoFace” without anyone changing code.',
  },
  {
    title: 'Branching with memory',
    body: 'Choices link to the next conversation asset. The dialogue manager remembers which branches the player has seen and hides choices that lead back to them, so a hub investigation can’t loop forever.',
  },
  {
    title: 'Text effects and sound',
    body: 'Eden can pick a word to shake or darken the rest of a line around it. The typewriter plays voice blips as it reveals letters and keeps the line breaks fixed.',
  },
];

const guardrails = [
  {
    title: 'Character counter',
    body: 'Every line shows a live count in the Inspector and turns red past 110 characters, the point where text would overflow the dialogue box.',
  },
  {
    title: 'Missing portraits',
    body: 'The emotion menu only lists portraits that character actually has. If an invalid one slips in, it snaps back to Neutral and logs a warning instead of showing an invisible character.',
  },
  {
    title: 'Manual overrides for glitches',
    body: 'A line can override the speaker’s name or portrait for one moment, to create a distorted or “imposter” beat without making a new character.',
  },
];

export default function HorrorVnKitPage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={
          <p>
            I built a Unity toolkit so Eden, our writer and artist, could write scenes, link choices and make a single word shake in the Inspector.
          </p>
        }
        hero={
          <LightboxImage
            src={`${IMG}/branching-choices.png`}
            alt="Visual novel scene: Ares asks where to start, with the choices Investigate the workbench and Check the padlocked freezer"
            width={1080}
            height={592}
            priority
            className="h-auto w-full"
            roundedClassName="rounded-none"
          />
        }
        heroCaption="A branching choice. Once a path has been explored, its button hides automatically. Art by Eden."
        glance={glance}
      />

      <CaseStudyBody>
        <Section
          id="goal"
          title="The design goal"
          intro={
            <p>
              Eden suggested Ink for branching dialogue. We wanted to keep the writing inside Unity, so I spent the time
              I would have used to integrate a scripting language on the horror effects instead.
            </p>
          }
        />

        <Section id="systems" title="Building a conversation">
          <CardGrid items={systems} />
          <MediaGrid>
            <Figure caption="A targeted jitter effect on one word, set up entirely in the Inspector.">
              <LightboxImage src={`${IMG}/jitter-text-effect.png`} alt="Dialogue line with the word jitter shaking in red" width={1190} height={703} className="h-auto w-full" roundedClassName="rounded-none" />
            </Figure>
            <Figure caption="The styled dialogue box, with a handwritten font baked for TextMeshPro.">
              <LightboxImage src={`${IMG}/dialogue-scene.png`} alt="Dialogue scene with Ares and the horror dialogue box" width={941} height={427} className="h-auto w-full" roundedClassName="rounded-none" />
            </Figure>
          </MediaGrid>
        </Section>

        <Section
          id="guardrails"
          title="Guardrails for the writer"
          intro={
            <p>
              Ares doesn’t have a SlightSmile portrait. If a line asks for it, my code logs a warning and shows his neutral expression.
            </p>
          }
        >
          <CardGrid items={guardrails} />
          <Figure caption="The emotion guardrail catching a portrait the character doesn't have.">
            <LightboxImage src={`${IMG}/emotion-guardrail-warning.png`} alt="Unity console warning: Ares does not have the SlightSmile expression, snapping back to Neutral" width={884} height={113} className="h-auto w-full" roundedClassName="rounded-none" />
          </Figure>
        </Section>

      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
