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
import DocViewer from '@/components/doc-viewer';
import type { DocPage } from '@/components/doc-viewer';
import LightboxImage from '@/components/lightbox-image';
import LightboxLocalVideo from '@/components/lightbox-local-video';
import { projectMetadata } from '@/content/project-helpers';

const slug = 'mumosa-crisis-response-vr' as const;

export const metadata = projectMetadata(
  slug,
  'Graduate client project for the Army Research Laboratory: a redesigned evidence dashboard and an Unreal prototype that ties reports, images, timelines and spatial evidence together.'
);

const IMG = '/images/projects/mumosa-crisis-response-vr';

const glance = [
  { label: 'My role', value: 'Led research and spatial prototyping; contributed to the dashboard information architecture' },
  { label: 'Team', value: 'Three-person graduate team: Georgi Tsvetanski, Kelly Ehrlich and Kamilah S.' },
  { label: 'Client', value: 'DEVCOM Army Research Laboratory (ARL), via a University of Baltimore interaction design course' },
  { label: 'Delivered', value: 'Literature review, paper prototype, Axure dashboard, Unreal proof of concept, client report' },
] as const;

const toc = [
  { id: 'unreal', label: 'Evidence markers' },
  { id: 'outcome', label: 'Outcome' },
  { id: 'paper-prototype', label: 'Paper prototype' },
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'research', label: 'Research' },
];

const dashboardItems = [
  {
    title: 'Incident + question entry',
    body: 'Replaced the role picker with natural-language questions: pick an incident and timeframe, then ask from suggested prompts.',
  },
  {
    title: 'Answer workspace',
    body: 'The AI answer with ranked confidence, text evidence, visual evidence and source metadata, all on one screen.',
  },
  {
    title: 'Evidence comparison',
    body: 'Side-by-side text and image sources with discrepancy callouts, source chains and investigator notes.',
  },
  {
    title: 'Timeline + event map',
    body: 'The most revised screen: a timeline with event nodes, a schema-backed relationship map with a legend, and a detail panel for participants, sources and conflicts.',
  },
  {
    title: 'Simulation evidence',
    body: 'The spatial review screen, renamed from "VR Scene Review" to match ARL\'s paper: 3D reconstruction with question-driven annotations and linked sources.',
  },
];

const litReviewPages: DocPage[] = Array.from({ length: 10 }, (_, index) => ({
  src: `${IMG}/mumosa-lit-review-p${String(index + 1).padStart(2, '0')}.png`,
  alt: `Page ${index + 1} of Georgi Tsvetanski's MUMOSA literature review`,
  width: 1041,
  height: 1347,
  caption:
    index === 0
      ? 'Opening page of my literature review.'
      : index === 9
        ? 'Closing page with references.'
        : undefined,
}));

export default function MumosaCrisisResponsePage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={<p>I built an Unreal prototype that lets investigators select a claim in a reconstructed scene and check the report or image behind it.</p>}
        hero={
          <LightboxLocalVideo
            src="/media/mumosa"
            poster="/media/mumosa-poster"
            title="MUMOSA spatial evidence review in Unreal Engine"
            triggerLabel="Play MUMOSA overview"
            className="aspect-video h-auto w-full object-cover"
            roundedClassName="rounded-none"
          />
        }
        heroCaption="Selecting evidence in the Unreal scene. The course prototype used structured JSON to simulate the dashboard handoff."
        glance={glance}
      />

      <CaseStudyBody toc={toc}>
        <Section id="unreal" title="From a marker to its source">
          <Prose>
            <p>I wrote reusable C++ markers that hold a claim, its confidence, any discrepancies and links to the sources. Selecting one opens the evidence panel beside the object, so the investigator can check the claim without losing sight of the scene.</p>
          </Prose>
          <MediaGrid>
            <Figure caption="Select the marker to see which part of the scene the claim concerns.">
              <LightboxImage src={`${IMG}/mumosa-vr-evidence-selection.png`} alt="Selected evidence marker in the Unreal scene" width={1920} height={1080} className="h-auto w-full" roundedClassName="rounded-none" />
            </Figure>
            <Figure caption="The panel shows the interpretation, confidence and links to the underlying evidence.">
              <LightboxImage src={`${IMG}/mumosa-vr-analysis-popup.png`} alt="Analysis panel open beside a scene marker" width={1920} height={1080} className="h-auto w-full" roundedClassName="rounded-none" />
            </Figure>
          </MediaGrid>
          <Prose>
            <p>I tied each marker to four timeline states. Switching between Before, Derailment, Smoke Spread and Response changes which evidence and hazard volumes appear. Investigators can also hide smoke, danger and uncertainty overlays individually.</p>
          </Prose>
          <ActionLinks links={[{ href: 'https://youtu.be/88Qk5ThLEmc', label: 'Unreal walkthrough on YouTube' }]} />
        </Section>

        <Section id="outcome" title="What we delivered">
          <Prose>
            <p>Our three-person team delivered a five-screen Axure prototype, my Unreal walkthrough and a report to ARL. I led the literature review and spatial prototype and contributed the information architecture, Axure specification and design system.</p>
            <p>In the course walkthrough, a mock query supplied the question and focus object. “Return to Dashboard” logged a JSON payload. The Unreal Engine 5.8 project now includes desktop and OpenXR controls. I haven’t verified comfort or performance on a physical headset.</p>
            <p>We wrote a usability script for an incident review. We haven’t measured investigator speed or accuracy with representative users.</p>
          </Prose>
          <DeepDive summary="Planned usability tasks">
            <Prose><p>We planned to ask participants what they would inspect first, have them reconstruct the sequence of events, then locate a source and explain how they would examine it in the scene.</p></Prose>
          </DeepDive>
        </Section>

        <Section id="paper-prototype" title="Testing the layout on paper">
          <Prose><p>I cut a headset window into paper and drew the controls. I put a sticky note beside the fire in the sketch to show how an investigator could reveal evidence without leaving the scene.</p></Prose>
          <Figure caption="Paper visor, controller labels and a sketch of the incident.">
            <LightboxImage src={`${IMG}/mumosa-prototype-headset-view.jpg`} alt="Paper VR prototype with controls for moving, revealing evidence and inspecting it" width={3806} height={2160} className="h-auto w-full" roundedClassName="rounded-none" />
          </Figure>
          <DeepDive summary="Evidence notes and the low-visibility sketch">
            <MediaGrid>
              <Figure caption="I placed each finding near its source.">
                <LightboxImage src={`${IMG}/mumosa-prototype-evidence-sticky-notes.jpg`} alt="Three sticky notes on the scene sketch" width={2991} height={2160} className="h-auto w-full" roundedClassName="rounded-none" />
              </Figure>
              <Figure caption="A second sketch obscures landmarks with smoke.">
                <LightboxImage src={`${IMG}/mumosa-prototype-smoke-scene.png`} alt="The crisis scene in low visibility" width={602} height={402} className="h-auto w-full" roundedClassName="rounded-none" />
              </Figure>
            </MediaGrid>
          </DeepDive>
        </Section>

        <Section id="dashboard" title="The team’s dashboard redesign">
          <Prose>
            <p id="brief">ARL’s MUMOSA dashboard brings together reports, images and reconstructions after a crisis. Our redesign starts with an incident and a question. Investigators can compare conflicting sources, trace events on a timeline and open the scene when location matters.</p>
            <p>Our first timeline had no legend. We added one, linked event nodes to sources and gave each event a detail panel for participants and conflicts. My teammates carried investigator notes across views.</p>
          </Prose>
          <Figure caption="ARL's published MUMOSA dashboard, our starting point. Figure from Lukin et al., “MUMOSA, Interactive Dashboard for MUlti-MOdal Situation Awareness” (FuturED workshop, 2024).">
            <LightboxImage
              src={`${IMG}/mumosa-banner.png`}
              alt="ARL's original MUMOSA dashboard: multimodal Q/A, textual and visual evidence, schema and simulation evidence"
              width={995}
              height={645}
              className="h-auto w-full bg-white"
              roundedClassName="rounded-none"
              popupCaption="ARL's published MUMOSA dashboard (Lukin et al., FuturED 2024). The starting point for our redesign."
            />
          </Figure>
          <DeepDive summary="Five dashboard screens and the team planning board">
            <CardGrid items={dashboardItems} />
            <MediaGrid>
              <Figure caption="Team planning board from the low-fidelity phase: dashboard ideas and the VR paper-prototype strip, developed in parallel.">
                <LightboxImage
                  src={`${IMG}/mumosa-figjam-board-overview.png`}
                  alt="Team planning board with dashboard wireframes, inspiration and the VR paper prototype section"
                  width={1041}
                  height={994}
                  className="h-auto w-full"
                  roundedClassName="rounded-none"
                />
              </Figure>
              <Figure caption="The VR cluster of the board: cognitive goals, risks (hardware cost, motion sickness, data streaming) and mitigations.">
                <LightboxImage
                  src={`${IMG}/mumosa-planning-board-vr-cluster.png`}
                  alt="Planning board VR cluster with cognitive goals, risks and mitigations"
                  width={1215}
                  height={1022}
                  className="h-auto w-full"
                  roundedClassName="rounded-none"
                />
              </Figure>
            </MediaGrid>
          </DeepDive>
        </Section>

        <Section id="research" title="Literature review">
          <Prose><p>I looked at how investigators keep track of competing information. One design decision came from that review. Wherever the dashboard summarizes a claim, show the evidence and any conflicts alongside it.</p></Prose>
          <ActionLinks links={[{ href: '/documents/projects/mumosa-crisis-response-vr/georgi-tsvetanski-mumosa-literature-review.pdf', label: 'My literature review (PDF)' }]} />
          <DeepDive summary="Read the ten-page review here">
            <DocViewer title="My MUMOSA literature review" description="Situational awareness, cognitive load and multimodal crisis response." pages={litReviewPages} />
          </DeepDive>
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
