import { ActionLinks, CardGrid, CaseStudyHeader, CaseStudyShell, Figure, Prose, Section } from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import LightboxImage from '@/components/lightbox-image';
import LightboxVideo from '@/components/lightbox-video';
import { projectMetadata } from '@/content/project-helpers';

const slug = 'totally-bugged-out' as const;

export const metadata = projectMetadata(
  slug,
  'Solo first-person bug survival prototype: a throw-anything system, multi-state roach AI, and enemies that climb walls and ceilings.'
);

const glance = [
  { label: 'My role', value: 'Solo designer and developer (free-time project)' },
  { label: 'Built with', value: 'Unity, C#, Blender, WebGL' },
  { label: 'Challenge', value: 'Responsive object throwing against wall-climbing enemy AI' },
  { label: 'Result', value: 'A playable survival prototype with tested combat and AI systems' },
] as const;

const systems = [
  {
    title: 'Throw anything',
    body: 'A Rigidbody-based system lets the player pick up household props and use them as weapons.',
  },
  {
    title: 'Roach behaviour',
    body: 'I used SphereCast to let roaches climb walls and ceilings. Squash one and the others nearby scatter.',
  },
  {
    title: 'Survival loop',
    body: 'Health and a timer keep the pressure on and reward efficiency, with win and lose conditions.',
  },
];

export default function TotallyBuggedOutPage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={
          <p>
            I built a first-person survival game where you can clear a house with bug spray and whatever you can pick up and throw.
          </p>
        }
        actions={<ActionLinks links={[{ href: 'https://gogo81.itch.io/totally-bugged-out', label: 'Play in the browser (itch.io)', primary: true }]} />}
        hero={
          <div className="aspect-video">
            <LightboxVideo
              embedUrl="https://www.youtube.com/embed/u_uQalC8x_Y"
              thumbnailUrl="https://img.youtube.com/vi/u_uQalC8x_Y/maxresdefault.jpg"
              title="Totally Bugged Out gameplay"
              className="h-full w-full object-cover"
              roundedClassName="rounded-none"
            />
          </div>
        }
        heroCaption="Gameplay video."
        glance={glance}
      />

      <CaseStudyBody>
        <Section id="systems" title="Combat and AI">
          <CardGrid items={systems} />
          <Figure caption="Household props double as weapons.">
            <LightboxImage src="/images/Totally Bugged Out_page_mainPhoto.png" alt="Totally Bugged Out gameplay screenshot" width={596} height={334} className="h-auto w-full" roundedClassName="rounded-none" />
          </Figure>
        </Section>

        <Section
          id="challenges"
          title="Picking up a weapon"
          intro={
            <p>
              I used Quick Outline to mark objects you can grab. One C# script, <code>PickupAndThrowManager</code>,
              handles pickup and the throw arc for all of them. I adapted props from free Unity kits in Blender and used
              Pixabay audio for the throws and impacts.
            </p>
          }
        >
          <ActionLinks
            links={[
              { href: 'https://docs.google.com/document/d/1jzVgY0v35YnP3SgC22iMdTLhXWFto3gIAMeecEug4YM/edit?usp=sharing', label: 'Dev notes' },
              { href: 'https://docs.google.com/document/d/1W6ZaNEkFeXCRFYmjpj-PdToEHJoA4ZVVI6UWBz3XbQ4/edit?usp=sharing', label: 'Game design document' },
            ]}
          />
          <Prose>
            <p>
              <small>
                Thanks to the Unity and Reddit developer communities, my professors and classmates at Montgomery College, free asset creators on
                the Unity Asset Store and Pixabay, and early playtesters for honest, practical feedback.
              </small>
            </p>
          </Prose>
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
