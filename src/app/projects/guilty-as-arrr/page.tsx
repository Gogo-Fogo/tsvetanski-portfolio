import {
  ActionLinks,
  CaseStudyHeader,
  CaseStudyShell,
  DeepDive,
  Figure,
  MediaGrid,
  Section,
  Split,
} from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import LightboxImage from '@/components/lightbox-image';
import LightboxLocalVideo from '@/components/lightbox-local-video';
import { projectMetadata } from '@/content/project-helpers';

const slug = 'guilty-as-arrr' as const;

export const metadata = projectMetadata(
  slug,
  'A networked pirate social-deduction game in Unity with Photon Fusion and proximity voice. I led the team and rescoped it to a working multiplayer slice.'
);

const IMG = '/images/projects/guilty-as-arr';
const DOCS = '/documents/projects/guilty-as-arrr/recruiter';

const glance = [
  { label: 'My role', value: 'Team lead, systems developer and playtest coordinator' },
  { label: 'Built with', value: 'Unity URP, Photon Fusion, Photon Voice 2' },
  { label: 'Team', value: 'Melanie on environment art, Jeffrey T. Dooms on writing and systems. Connor was on the original team.' },
  { label: 'Result', value: 'Playable multiplayer prototype delivered in one semester' },
] as const;

export default function GuiltyAsArrrPage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={
          <p>
            I built proximity voice into our pirate game so players could pull someone aside to make an accusation without the whole crew hearing.
          </p>
        }
        hero={
          <LightboxLocalVideo
            src="/media/guilty"
            poster="/media/guilty-poster"
            title="Guilty As Arrr overview"
            triggerLabel="Play Guilty As Arrr overview"
            className="aspect-video h-auto w-full object-cover"
            roundedClassName="rounded-none"
          />
        }
        heroCaption="How voice chat worked on the ship and what changed after playtesting."
        glance={glance}
      />

      <CaseStudyBody>
        <Section
          id="what-i-built"
          title="Who can hear you?"
          intro={
            <p>
              I used Photon Fusion for sessions and round rules. In Photon Voice 2 I tuned how voices fade with distance
              and direction. Walking closer to a conversation makes it easier to overhear.
            </p>
          }
        />

        <Section
          id="rescope"
          title="From four teammates to three"
          intro={
            <p>
              Our first design included bribes and a mutiny vote to replace the captain. When a teammate left mid-semester,
              I narrowed the work to the multiplayer session, voice chat and round rules.
              In the revised design the crew votes in private and the captain decides who walks the plank.
            </p>
          }
        >
          <ActionLinks
            links={[
              { href: `${DOCS}/guilty-as-arrr-gdd-original.docx`, label: 'Original GDD (Word)' },
              { href: `${DOCS}/guilty-as-arrr-gdd-rescoped.docx`, label: 'Rescoped GDD (Word)' },
              { href: `${DOCS}/guilty-as-arrr-dgc-community.docx`, label: 'Community notes (Word)' },
            ]}
          />
        </Section>

        <Section id="playtests" title="Playtests">
          <Split
            media={
              <Figure caption="A playtester up in the rigging.">
                <LightboxImage
                  src="/images/GuiltyAsArr_Playtest.png"
                  alt="Playtester exploring ship traversal routes and collision boundaries"
                  width={1031}
                  height={1029}
                  className="h-auto w-full"
                  roundedClassName="rounded-none"
                />
              </Figure>
            }
          >
            <p>
              My favourite part of playtesting is watching people break the game. One tester used the seams between colliders
              to climb higher than we’d planned, then walked a rope like a true pirate.
            </p>
            <p>I also ran a project social account to share progress and collect playtest feedback.</p>
          </Split>
          <DeepDive summary="More screenshots">
            <MediaGrid>
              <Figure caption="The ship hold: warm light and geometry players used in unexpected ways.">
                <LightboxImage src={`${IMG}/ship-interior.png`} alt="Ship hold interior with stacked cannonballs" width={2242} height={945} className="h-auto w-full" roundedClassName="rounded-none" />
              </Figure>
              <Figure caption="The ship scene in the Unity editor.">
                <LightboxImage src={`${IMG}/ship-editor.png`} alt="Unity editor with the pirate ship scene" width={3608} height={1394} className="h-auto w-full" roundedClassName="rounded-none" />
              </Figure>
              <Figure caption="The ocean level the ship travels through.">
                <LightboxImage src={`${IMG}/level-ocean.png`} alt="Ocean level with dark rock formations in the Unity editor" width={4417} height={1393} className="h-auto w-full" roundedClassName="rounded-none" />
              </Figure>
              <Figure caption="The project's X profile for community updates.">
                <LightboxImage src="/images/GuiltyAsArr_XProfile.png" alt="Guilty As Arrr X profile" width={2048} height={893} className="h-auto w-full" roundedClassName="rounded-none" />
              </Figure>
            </MediaGrid>
          </DeepDive>
        </Section>

      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
