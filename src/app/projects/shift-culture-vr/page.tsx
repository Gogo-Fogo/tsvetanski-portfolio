import {
  ActionLinks,
  BulletList,
  CaseStudyHeader,
  CaseStudyShell,
  Figure,
  MediaGrid,
  Section,
  Split,
} from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import LightboxImage from '@/components/lightbox-image';
import { projectMetadata } from '@/content/project-helpers';

const slug = 'shift-culture-vr' as const;

export const metadata = projectMetadata(
  slug,
  'A VR dirt-bike safety prototype for B-360, a Baltimore youth STEM nonprofit, built to run on low-cost mobile VR for first-time users.'
);

const glance = [
  { label: 'My role', value: 'Technical implementation, VR interaction flow, gameplay feel and comfort testing' },
  { label: 'Team', value: "Zefran Jehle and Lewis Plested, in Dr. Elka Cahn's community game-design class" },
  { label: 'Client', value: 'B-360, a Baltimore youth STEM nonprofit' },
  { label: 'Result', value: 'B-360 tried the class prototype in person' },
] as const;

const loop = [
  'Inspect a dirt bike in a workshop to learn its parts.',
  'Answer short quiz prompts on safety and bike knowledge.',
  'Test-ride the bike in first person.',
];

export default function ShiftCultureVrPage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={
          <p>
            I built the controls for a dirt-bike safety prototype that B-360 could run on a phone in a Cardboard-style headset.
          </p>
        }
        actions={
          <ActionLinks
            links={[
              { href: 'https://www.ubalt.edu/about/newsroom/ubalt-stories-community-game-design.cfm', label: 'UBalt news story (Jan 30, 2026)', primary: true },
              { href: 'https://b360baltimore.org/', label: 'About B-360' },
            ]}
          />
        }
        hero={
          <LightboxImage
            src="/images/B360_bike_simulator.png"
            alt="First-person riding view in the B-360 VR dirt-bike simulator"
            width={1920}
            height={895}
            priority
            className="h-auto w-full"
            roundedClassName="rounded-none"
          />
        }
        heroCaption="The riding section of our original class prototype."
        glance={glance}
      />

      <CaseStudyBody>
        <Section id="prototype" title="The workshop demo">
          <Split
            media={
              <Figure caption="The opening menu in the class prototype.">
                <LightboxImage
                  src="/images/B360_mainmmenu.png"
                  alt="Main menu of the VR prototype"
                  width={1600}
                  height={900}
                  className="h-auto w-full"
                  roundedClassName="rounded-none"
                />
              </Figure>
            }
          >
            <BulletList items={loop} />
          </Split>
          <MediaGrid>
            <Figure caption="The low-cost phone headset we designed for.">
              <LightboxImage
                src="/images/B360_budget_phoneVR.png"
                alt="Low-cost mobile VR headset used for the prototype"
                width={1600}
                height={900}
                className="h-auto w-full"
                roundedClassName="rounded-none"
              />
            </Figure>
            <Figure caption="Development and team testing.">
              <LightboxImage
                src="/images/B360_dev_vr.jpeg"
                alt="Development preview of the B-360 VR prototype"
                width={1600}
                height={900}
                className="h-auto w-full"
                roundedClassName="rounded-none"
              />
            </Figure>
          </MediaGrid>
        </Section>

        <Section
          id="outcome"
          title="Outcome"
          intro={
            <>
              <p>
                We watched B-360 try the prototype at our final class meeting. Nobody reported motion sickness during that session.
              </p>
              <p>
                Later work on the workshop produced builds for Windows, Quest 3, Android and iOS.
                Physical testing on the target devices is still pending.
              </p>
            </>
          }
        >
          <Figure caption="Community volunteering connected to the outreach side of the project.">
            <LightboxImage
              src="/images/B360_volunteering_baltimore.jpeg"
              alt="Community volunteering in Baltimore tied to the B-360 collaboration"
              width={1600}
              height={900}
              className="h-auto w-full"
              roundedClassName="rounded-none"
            />
          </Figure>
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
