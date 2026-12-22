import {
  ActionLinks,
  DeepDive,
  CardGrid,
  CaseStudyHeader,
  CaseStudyShell,
  Figure,
  MediaGrid,
  Prose,
  Section,
} from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import LightboxImage from '@/components/lightbox-image';
import { projectMetadata } from '@/content/project-helpers';

const slug = 'cranky-game-jam' as const;

export const metadata = projectMetadata(
  slug,
  'Split-screen local multiplayer built in one week for Global Game Jam 2024: pugs chasing squirrels. I was project manager, 3D artist and animator.'
);

const glance = [
  { label: 'My role', value: 'Project manager, 3D artist and animator' },
  { label: 'Team and pace', value: 'Global Game Jam 2024 team, one-week sprint, UBalt site at the Universities at Shady Grove' },
  { label: 'Built with', value: 'Unity, Blender, Substance Painter' },
  { label: 'Result', value: 'A complete split-screen Windows build, delivered on time' },
] as const;

const art = [
  {
    title: 'Modelling and rigging',
    body: 'Built from scratch in Blender with a flexible rig for the exaggerated, floppy movement the game needed.',
  },
  {
    title: 'Textures',
    body: 'Hand-painted stylised textures in Substance Painter, chosen to stay readable on a split screen.',
  },
];

export default function CrankyGameJamPage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={
          <p>
            I managed our jam team and built the floppy pug you control in a split-screen race to catch squirrels.
          </p>
        }
        actions={
          <ActionLinks links={[{
            href: 'https://docs.google.com/presentation/d/1-Pe5afGlmk3xhx1DTXY-sLpxyAqgKiaYJ33Mq-4bof8/edit?usp=sharing',
            label: 'View jam slides',
            primary: true,
          }]} />
        }
        hero={
          <LightboxImage
            src="/images/CRANKY_Animation_Blender_Rigging.png"
            alt="The Cranky pug rig and animation controls in Blender"
            width={3840}
            height={2043}
            priority
            className="h-auto w-full"
            roundedClassName="rounded-none"
          />
        }
        heroCaption="My Blender rig for the “Make Me Laugh” challenge at Global Game Jam 2024."
        glance={glance}
      />

      <CaseStudyBody>
        <Section id="pug" title="The pug, from model to game">
          <CardGrid items={art} columns={2} />
          <MediaGrid>
            <Figure caption="The finished pug render.">
              <LightboxImage src="/images/Cranky_Pug_Render_Blender.png" alt="Cranky pug render in Blender" width={430} height={212} sizes="(min-width: 1024px) 430px, 90vw" lightboxMaxWidth={430} className="h-auto w-full" roundedClassName="rounded-none" />
            </Figure>
            <Figure caption="Texturing in Substance Painter.">
              <LightboxImage src="/images/Cranky_SubstancePainter.png" alt="Cranky pug texturing in Substance Painter" width={1000} height={1000} className="h-auto w-full" roundedClassName="rounded-none" />
            </Figure>
          </MediaGrid>
          <Prose>
            <p>
              <small>
                The pug concept was inspired by the work of Gil Rimmer and Rhenan Fidelis; all modelling, rigging and animation were made from
                scratch for this project.
              </small>
            </p>
            <p>I later rebuilt the game as a <a href="/projects/cranky-squirrel-annihilator">solo project</a>.</p>
          </Prose>
        </Section>

        <Section
          id="management"
          title="Running the jam"
          intro={<p>I split the art and design tasks across the team and tracked which animations still needed to go into the Windows build. We tested it with a keyboard and a handheld controller.</p>}
        >
          <DeepDive summary="Team tasks on Trello">
            <Figure caption="The Trello sprint board.">
              <LightboxImage src="/images/Cranky_GameJam_Trello.png" alt="Cranky jam Trello board" width={1400} height={900} className="h-auto w-full" roundedClassName="rounded-none" />
            </Figure>
          </DeepDive>
        </Section>

        <Section id="results" title="Demo day">
          <Figure caption="Demo day, playing on a Lenovo Legion Go.">
            <LightboxImage src="/images/Cranky_GameJam_DemoDay_Handheld_LegionGo.jpg" alt="Cranky demo day on a Lenovo Legion Go" width={1400} height={900} className="h-auto w-full" roundedClassName="rounded-none" />
          </Figure>
          <DeepDive summary="Jam page and design documents">
            <ActionLinks
              links={[
                { href: 'https://globalgamejam.org/games/2024/cranky-6', label: 'Global Game Jam page', primary: true },
                { href: 'https://docs.google.com/document/d/1tJRc-iaIuqC71HeNq85wr4q9N26GP7WCNk34q3LItCQ/edit?usp=sharing', label: 'Jam GDD' },
                { href: 'https://docs.google.com/document/d/1eFnm2fgrBZUmR9nk0wMXdvT5SPWTmVtTMpOW1DCmleg/edit?usp=sharing', label: 'Concept overview' },
              ]}
            />
          </DeepDive>
          <Prose>
            <p>
              Thanks to Julian Apostolov (
              <a href="https://www.instagram.com/uapostolov_17/" target="_blank" rel="noreferrer">
                @uapostolov_17
              </a>
              ) for helping troubleshoot pug and texture issues at 2 a.m.
            </p>
          </Prose>
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
