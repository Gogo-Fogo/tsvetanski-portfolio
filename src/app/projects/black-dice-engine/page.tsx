import Link from 'next/link';
import { CaseStudyHeader, CaseStudyShell, Prose, Section } from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import LightboxLocalVideo from '@/components/lightbox-local-video';
import { projectMetadata } from '@/content/project-helpers';

const slug = 'black-dice-engine' as const;

export const metadata = projectMetadata(slug);

const glance = [
  { label: 'My role', value: 'Solo designer and developer' },
  { label: 'Built with', value: 'Node.js, TypeScript, SQLite and browser clients' },
  { label: 'Full session', value: 'Tabletop rules, player sheets and optional local image generation' },
  { label: 'Party Mode', value: 'One server for the host, TV and phones. Physical table rehearsal is pending.' },
] as const;

export default function BlackDiceEnginePage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={<p>I built a local tabletop RPG server that rolls dice, tracks the session and decides what each player can see.</p>}
        hero={
          <dl className="grid grid-cols-3 divide-x divide-[var(--border)] bg-[var(--surface)] py-6 text-center">
            {[['Roll', '2d6+3'], ['Dice', '4 + 1'], ['Total', '8']].map(([label, result]) => (
              <div key={label}>
                <dt className="text-sm text-[var(--muted)]">{label}</dt>
                <dd className="mt-2 font-mono text-xl font-semibold sm:text-3xl">{result}</dd>
              </div>
            ))}
          </dl>
        }
        heroCaption="One recorded run of the server’s dice function. The two dice came up 4 and 1, then the server added the +3 modifier."
        glance={glance}
      />

      <CaseStudyBody>
        <Section id="problem" title="Who decides whether a roll counts?">
          <Prose>
            <p>A language model can describe a successful attack before a player has rolled. I keep that decision in the game server. It parses the dice expression, checks the requested dice and modifier, rolls and records the result. The narration can refer to that record.</p>
          </Prose>
        </Section>
        <Section id="status" title="One session, two views">
          <Prose>
            <p>Each client receives a filtered snapshot. The server builds the player view from an explicit list of fields so adding a new game master field doesn’t automatically expose it to players.</p>
            <p>In a test with a sample character, Rowan, both players saw 12 of 18 hit points. Only the player controlling Rowan saw the note “Meet at dusk”. The other player received an empty notes list.</p>
          </Prose>
        </Section>
        <Section id="architecture" title="Running a session">
          <Prose>
            <p>Party Mode serves the host, TV and phone screens without model or media services. I’ve checked the layouts in a browser. A rehearsal with physical phones and a TV is still pending.</p>
            <p>In a full session the host can enable the <Link href="/projects/comfyui-production-pipeline">ComfyUI router</Link> for character portraits and scenes. Keeping that service optional lets me run the table without loading an image model.</p>
          </Prose>
          <div className="max-w-2xl">
            <LightboxLocalVideo
              src="/media/black-dice"
              poster="/media/black-dice-poster"
              title="Black Dice Engine architecture overview"
              triggerLabel="Play architecture overview"
              className="aspect-video h-auto w-full object-cover"
            />
          </div>
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
