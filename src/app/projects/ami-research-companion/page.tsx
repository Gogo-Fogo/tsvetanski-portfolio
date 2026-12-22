import { CaseStudyHeader, CaseStudyShell, Figure, MediaGrid, Prose, Section } from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import LightboxImage from '@/components/lightbox-image';
import LightboxLocalVideo from '@/components/lightbox-local-video';
import { projectMetadata } from '@/content/project-helpers';

const slug = 'ami-research-companion' as const;

export const metadata = projectMetadata(
  slug,
  'A private research app I built for my mother: it searches her local documents, shows the original pages, and keeps evidence organised on her MacBook.'
);

const IMG = '/images/projects/ami';

const glance = [
  { label: 'My role', value: 'Solo product designer and developer' },
  { label: 'Built with', value: 'Python, FAISS, local storage, Codex SDK bridge, HTML/CSS/JS' },
  { label: 'Platform', value: 'Browser-based app packaged for macOS' },
  { label: 'Result', value: "Running on my mother's MacBook as a portable app with its own data folder" },
] as const;

export default function AmiPage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={<p>I built Ami for my mother so she could search her research library and open the original page behind an answer.</p>}
        hero={
          <LightboxLocalVideo
            src="/media/ami"
            poster="/media/ami-poster"
            title="Ami local research companion walkthrough"
            triggerLabel="Play Ami walkthrough"
            className="aspect-video h-auto w-full object-cover"
            roundedClassName="rounded-none"
          />
        }
        heroCaption="The library and FAISS index stay on her MacBook. For AI answers, Ami sends the selected passages to Codex through a local bridge."
        glance={glance}
      />

      <CaseStudyBody>
        <Section id="build" title="Checking an answer against the PDF">
          <Prose>
            <p id="problem">My mother had articles, books and notes in different places. I built an importer for PDFs, EPUBs, text files and Markdown. Ami finds passages locally, then displays the matching pages alongside the answer so she can read them in context.</p>
          </Prose>
          <MediaGrid>
            <Figure caption="A saved conversation with its source pages.">
              <LightboxImage src={`${IMG}/ami-chat-evidence.png`} alt="Ami answer with the matching document previews" width={1800} height={1200} className="h-auto w-full" roundedClassName="rounded-none" />
            </Figure>
            <Figure caption="When the library has no direct match, Ami says so and suggests a follow-up.">
              <LightboxImage src={`${IMG}/ami-chat-followup.png`} alt="Follow-up answer with a reference image and possible next steps" width={1800} height={1200} className="h-auto w-full" roundedClassName="rounded-none" />
            </Figure>
          </MediaGrid>
        </Section>

        <Section id="testing" title="What broke on her MacBook">
          <Prose>
            <p>When she opened Ami a second time, the first server was still using the port. I changed the launcher to detect the running server and reopen its tab. A browser heartbeat and a shutdown signal let the background service exit when she closes the tab.</p>
            <p id="outcome">I packaged the application as <code>Ami.app</code> and kept the library, search index and personal records in <code>AmiData</code>. She can move or back up that folder separately.</p>
          </Prose>
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
