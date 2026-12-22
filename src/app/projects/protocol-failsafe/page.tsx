import { CaseStudyHeader, CaseStudyShell, DeepDive, Figure, Prose, Section } from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import LightboxImage from '@/components/lightbox-image';
import LightboxLocalVideo from '@/components/lightbox-local-video';
import { projectMetadata } from '@/content/project-helpers';

const slug = 'protocol-failsafe' as const;

export const metadata = projectMetadata(slug, 'I tested eight local models on eight questions for a household reference kit that runs offline on Windows and macOS.');

const glance = [
  { label: 'My role', value: 'System design, model selection and testing. I directed the implementation with Claude Code.' },
  { label: 'Built with', value: 'Python standard library, Kiwix and Ollama' },
  { label: 'Hardware', value: 'Windows desktop with an RTX 5070 Ti and a 2019 Intel i9 MacBook Pro' },
  { label: 'Result', value: 'Both machines completed the question flow with external network access disabled.' },
] as const;

const measurements = [
  ['Desktop GPU', 'gemma4:12b', '7–12 s', 'Unmeasured'],
  ['MacBook CPU', 'qwen3.5:4b', '50 s', '0.42 Wh'],
  ['MacBook CPU, low battery', 'qwen3.5:2b', '25 s', '0.20 Wh'],
];

export default function ProtocolFailsafePage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={<p>I designed an offline household reference kit and measured how much battery each answer costs on a MacBook.</p>}
        hero={
          <LightboxLocalVideo
            src="/media/protocol"
            poster="/media/protocol-poster"
            title="Protocol Failsafe offline kit overview"
            triggerLabel="Play Protocol Failsafe overview"
            className="aspect-video h-auto w-full object-cover"
            roundedClassName="rounded-none"
          />
        }
        heroCaption="How the kit searches a local library, cites passages and displays prewritten first-aid cards."
        glance={glance}
      />

      <CaseStudyBody>
        <Section id="models" title="Time and energy per answer">
          <Prose>
            <p>On battery, switching from the 4B to the 2B model roughly halved both the wait and the energy per answer. I kept the smaller model as a low-battery option.</p>
          </Prose>
          <table className="w-full max-w-3xl table-fixed text-left text-[0.8rem] sm:text-base">
            <caption className="pb-3 text-left text-sm text-[var(--muted)]">Approximate measurements on my two machines</caption>
            <thead>
              <tr className="border-b border-[var(--border)]">
                <th className="w-[44%] py-2" scope="col">Hardware and model</th>
                <th className="w-[21%]" scope="col">Time</th>
                <th scope="col">Energy</th>
              </tr>
            </thead>
            <tbody>
              {measurements.map(([hardware, model, time, energy]) => (
                <tr className="border-b border-[var(--border)]" key={model}>
                  <th className="py-3 pr-2 font-medium" scope="row">{hardware}<code className="block text-xs">{model}</code></th>
                  <td>{time}</td>
                  <td>{energy}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Section>

        <Section id="outcome" title="Eight models, eight questions">
          <Prose>
            <p>I gave each model the same eight questions. One had no answer in the library. All eight models refused it. On the other questions, some models added claims I couldn’t find in the passages. I dropped those models.</p>
            <p>On this test set, <code>gemma4:12b</code> cited its sources throughout and I found no unsupported facts in its answers. That small test can’t establish accuracy on new questions.</p>
          </Prose>
        </Section>

        <Section id="answers" title="Why “fridge” found a pork shortage">
          <Prose>
            <p>My first keyword search returned an article about a pork shortage for “fridge”. I now ask the model for encyclopedia topics first. Kiwix checks exact titles, then searches article text. The model gets the relevant paragraphs and cites them in the answer.</p>
            <p>The 2B model also kept copying my sample answer. Moving the example into separate chat turns fixed that.</p>
          </Prose>
          <Figure caption="The four stages from a question to an answer with sources.">
            <LightboxImage src="/images/projects/protocol-failsafe/protocol-failsafe-pipeline-hero.png" alt="Question, topic selection, offline article search and cited response" width={1600} height={660} className="h-auto w-full" roundedClassName="rounded-none" />
          </Figure>
        </Section>

        <Section id="safety" title="Limits on the model">
          <Prose>
            <p>A 27B model filled the graphics card’s memory and froze Windows. I reserved 2 GB for the display, limited Ollama to one model at a time and set a two-minute load timeout.</p>
            <p>For matching first-aid questions the app displays a prewritten card first. Code adds the emergency contact reminder. If the sources don’t cover a question, the model is instructed to say so. The kit is a reference only. It cannot replace emergency services or first-aid training.</p>
          </Prose>
          <DeepDive summary="Library, setup and offline checks">
            <Prose>
              <p id="kit">Kiwix serves Wikipedia, WikiMed, iFixit and other references locally. I included eight printable cards, 48 first-aid videos, household checklists and offline games.</p>
              <p id="setup">My setup guide checks available memory, GPU and disk space before recommending a model and library size. The launcher starts a local chat page that streams output from my Python script.</p>
              <p id="verification">I checked the downloads against Kiwix’s published checksums and tested the full question flow in network-restricted environments. On macOS, only localhost was reachable.</p>
            </Prose>
          </DeepDive>
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
