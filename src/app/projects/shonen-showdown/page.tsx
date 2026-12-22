import {
  ActionLinks,
  CardGrid,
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

const slug = 'shonen-showdown' as const;

export const metadata = projectMetadata(
  slug,
  'Lead developer on a networked first-person trading card game in Unity 6: the rules engine, Photon Fusion 2 networking and a ScriptableObject card-data system.'
);

const IMG = '/images/projects/shonen-showdown';
const DOCS = '/documents/projects/shonen-showdown/recruiter';

const glance = [
  { label: 'My role', value: 'Lead developer: battle rules, turn flow, networking and card-data architecture' },
  { label: 'Team', value: 'Three-person student team: Georgi (lead developer), Ricardo (art), Sam (data and audio)' },
  { label: 'Built with', value: 'Unity 6 (URP), C#, Photon Fusion 2, ScriptableObjects' },
  { label: 'Challenge', value: 'Keep turn phases, card effects, summons, attacks and visible state in sync across the network' },
] as const;

const rules = [
  {
    title: 'Whose turn is it?',
    body: 'My TurnManager shares the active player, turn number and phase over Photon Fusion 2. A normal summon is legal once per turn, in either main phase.',
  },
  {
    title: 'Declaring an attack',
    body: 'Drag from a monster to its target. The turn manager blocks attacks on turn one and checks that the active player is in the battle step.',
  },
  {
    title: 'During damage calculation',
    body: 'The activation check narrows the choices to counter traps and cards that change attack or defence. A regular trap fails that check.',
  },
];

const modes = [
  { title: 'Standard Duel (1v1)', body: 'Classic rules, 8,000 life points, players across the table.' },
  { title: 'Tag Team (2v2)', body: '16,000 shared life points, alternating turns, voice chat for everyone.' },
  { title: 'Raid Boss (2v1)', body: 'One boss player with double life points and bonus cards against two challengers.' },
  { title: 'Battle Royale (FFA)', body: 'Four players; the last with life points wins.' },
];

const team = [
  {
    title: 'Georgi: lead developer',
    body: 'Core battle scene and logic, lobby and menus, Photon Fusion 2 networking, the turn state machine, the card templates and keywords.',
  },
  {
    title: 'Ricardo: art (in production)',
    body: 'Custom 3D monster models and animation, the environment, card illustration import, UI polish.',
  },
  {
    title: 'Sam: data and audio',
    body: 'Card data entry, keyword assets, balance and stats, sound effects and music.',
  },
];

export default function ShonenShowdownPage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={
          <p>
            I built the turn rules, networking and card data for a first-person card game where you drag from your monster to the one you want to attack.
          </p>
        }
        hero={
          <LightboxLocalVideo
            src="/media/shonen"
            poster="/media/shonen-poster"
            title="Shonen Showdown gameplay showcase"
            triggerLabel="Play gameplay showcase"
            popupCaption="Card play and attack targeting from both sides of a recorded duel."
            popupCtaHref="https://www.youtube.com/watch?v=CIesifEUpTg"
            popupCtaLabel="Full prototype recording"
            className="aspect-video"
            roundedClassName="rounded-none"
          />
        }
        heroCaption="Card play and attack targeting from both sides of a recorded duel."
        glance={glance}
      />

      <CaseStudyBody>
        <Section id="rules" title="When can a player attack?">
          <CardGrid items={rules} />
          <MediaGrid>
            <Figure caption="Turn 11 with both sides of the board full.">
              <LightboxImage
                src={`${IMG}/field-full.png`}
                alt="Full board with monsters on both sides during the battle phase"
                width={1674}
                height={666}
                className="h-auto w-full"
                roundedClassName="rounded-none"
              />
            </Figure>
            <Figure caption="Drag-to-target attack declaration; the dashed line runs from attacker to target.">
              <LightboxImage
                src={`${IMG}/attack-declare.png`}
                alt="Attack declaration with a red dashed arrow targeting the opponent's monster"
                width={1481}
                height={599}
                className="h-auto w-full"
                roundedClassName="rounded-none"
              />
            </Figure>
          </MediaGrid>
        </Section>

        <Section id="data" title="Card data the team can extend">
          <Split
            media={
              <Figure caption="The CardData template in the Unity Inspector.">
                <LightboxImage
                  src={`${IMG}/unity-editor.png`}
                  alt="Unity editor with the CardData ScriptableObject inspector"
                  width={1711}
                  height={1388}
                  className="h-auto w-full"
                  roundedClassName="rounded-none"
                />
              </Figure>
            }
          >
            <p>
              Sam can change a monster’s level in a <code>CardData</code> ScriptableObject. The card calculates its own tribute cost.
              Raising it from level four to five costs one tribute. At level seven it costs two.
            </p>
            <p>
              I kept the game rules and the character’s background in separate fields. A card can count as a Spellcaster in battle
              and an Arrancar in the story.
            </p>
          </Split>
          <ActionLinks
            links={[
              { href: 'https://docs.google.com/spreadsheets/d/1j0_lvJtXyrgeOpKc3R4PLXgIjcxCwakaPbCksPANC-M/edit?usp=sharing', label: 'Card database (Google Sheet)' },
            ]}
          />
        </Section>

        <Section id="team" title="Who did what">
          <CardGrid items={team} />
          <DeepDive summary="Design notes on chaining effects and multiplayer modes">
            <p>
              In the proposed chain, one player attacks, the other responds with a trap and the attacker plays a quick spell.
              The spell resolves first, then the trap, then the attack. The design documents also describe four multiplayer modes.
            </p>
            <CardGrid items={modes} columns={2} />
          </DeepDive>
        </Section>

        <Section id="documents" title="Design documents">
          <ActionLinks
            links={[
              { href: `${DOCS}/shonen-showdown-gdd-v0-2.pdf`, label: 'Game design document v0.2 (PDF)' },
              { href: `${DOCS}/shonen-showdown-technical-bible-v03.pdf`, label: 'Technical bible v0.3 (PDF)' },
            ]}
          />
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
