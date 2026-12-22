import Link from 'next/link';
import { CaseStudyHeader, CaseStudyShell, DeepDive, Figure, MediaGrid, Prose, Section } from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import LightboxImage from '@/components/lightbox-image';
import LightboxLocalVideo from '@/components/lightbox-local-video';
import { projectMetadata } from '@/content/project-helpers';

const slug = 'comfyui-production-pipeline' as const;

export const metadata = projectMetadata(
  slug,
  'A repeatable local ComfyUI process for generating, reviewing, cleaning and exporting media for game prototypes, mods and tabletop tools.'
);

const glance = [
  { label: 'My role', value: 'Workflow designer, prompt author and asset-cleanup owner' },
  { label: 'Used in', value: 'Character concepts, material tests, mod assets and presentation media' },
  { label: 'Focus', value: 'Repeatable workflows, queued jobs, review points, metadata and export steps' },
  { label: 'House rule', value: 'Large models, private prompts and generated output stay out of public Git repositories' },
] as const;

const cleanupStages = [
  {
    title: 'AI-generated source',
    src: '/images/projects/comfyui-production-pipeline/prince-source-sheet.png',
    alt: 'Generated Prince-style asset sheet used as source material for cleanup',
    caption: 'The background and loose parts are still on the sheet.',
  },
  {
    title: 'BiRefNet mask',
    src: '/images/projects/comfyui-production-pipeline/prince-birefnet-cutout.png',
    alt: 'BiRefNet cutout pass for Prince-style asset sheet',
    caption: 'Background removal isolates the character and its parts.',
  },
  {
    title: 'Manual cleanup',
    src: '/images/projects/comfyui-production-pipeline/prince-final-clean-sheet.png',
    alt: 'Final cleaned Prince-style asset sheet',
    caption: 'I cleaned the cutout and checked the separated pieces before export.',
  },
];

export default function ComfyUiProductionPipelinePage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={<p>I built a router for local ComfyUI jobs and use it to turn generated artwork into cutouts I can clean up for game projects.</p>}
        hero={
          <LightboxLocalVideo
            src="/media/comfyui"
            poster="/media/comfyui-poster"
            title="ComfyUI Production Pipeline walkthrough"
            triggerLabel="Play pipeline walkthrough"
            className="aspect-video h-auto w-full object-cover"
            roundedClassName="rounded-none"
          />
        }
        heroCaption="A walkthrough of the local workflows, AI-assisted Prince sprite cleanup and normal maps."
        glance={glance}
      />

      <CaseStudyBody>
        <Section id="cleanup" title="Separating a character from the background">
          <Prose>
            <p>I started with an AI-generated sheet for the <Link href="/projects/prince-of-persia-warrior-within-mod">Prince of Persia mod</Link>. A mask isolated the figure, but I still had to check the edges, separate the layers and verify the scale in game.</p>
          </Prose>
          <MediaGrid columns={3}>
            {cleanupStages.map((stage) => (
              <Figure key={stage.src} caption={<><strong>{stage.title}.</strong> {stage.caption}</>}>
                <LightboxImage src={stage.src} alt={stage.alt} width={1532} height={1026} className="h-auto w-full" roundedClassName="rounded-none" />
              </Figure>
            ))}
          </MediaGrid>
        </Section>

        <Section id="router" title="What the router checks">
          <Prose>
            <p>Each request names a saved workflow, prompt template, output type and who can see the result. My router checks that metadata before queuing the job in ComfyUI. It saves the output outside the public repository.</p>
            <p>For <Link href="/projects/black-dice-engine">Black Dice Engine</Link>, the full session can use the router to generate a scene from a character reference. Party Mode runs without it.</p>
          </Prose>
          <Figure caption="A separate cleanup graph for the Dahaka. This graph and the Prince sheet above are different jobs.">
            <LightboxImage src="/images/projects/comfyui-production-pipeline/workflow-dahaka-cleanup-graph.png" alt="ComfyUI nodes for the Dahaka cleanup workflow" width={1920} height={1080} className="h-auto w-full" roundedClassName="rounded-none" />
          </Figure>
          <DeepDive summary="AI-assisted artwork for Shogun">
            <Prose><p>I used Gemini for portrait ideas, PixelLab for sprite and animation starting points and Aseprite for cleanup on <Link href="/projects/shogun-flowers-fall-in-blood">Shogun</Link>.</p></Prose>
            <MediaGrid>
              <Figure caption="AI-assisted Ronin Footman portrait reference.">
                <LightboxImage src="/images/projects/comfyui-production-pipeline/shogun-ronin-footman-portrait.png" alt="Ronin Footman portrait reference" width={832} height={1248} className="h-auto w-full" roundedClassName="rounded-none" />
              </Figure>
              <Figure caption="AI-assisted attack sprite for the same character.">
                <LightboxImage src="/images/projects/comfyui-production-pipeline/shogun-ronin-footman-attack.png" alt="Ronin Footman attack sprite" width={2048} height={3072} className="h-auto w-full" roundedClassName="rounded-none" />
              </Figure>
            </MediaGrid>
          </DeepDive>
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
