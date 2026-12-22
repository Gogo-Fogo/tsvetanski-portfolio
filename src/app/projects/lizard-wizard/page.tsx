import { ActionLinks, CardGrid, CaseStudyHeader, CaseStudyShell, DeepDive, Figure, Prose, Section } from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import LightboxImage from '@/components/lightbox-image';
import LightboxLocalVideo from '@/components/lightbox-local-video';
import { projectMetadata } from '@/content/project-helpers';

const slug = 'lizard-wizard' as const;

export const metadata = projectMetadata(slug, 'I built startup screens, worked on the dragon encounter and tuned movement for a five-person Unity capstone.');

const glance = [
  { label: 'My role', value: 'Startup flow, dragon encounter, movement fixes, predator sensing prototype and production setup' },
  { label: 'Team', value: 'Ibrahim Shaheed, Vivian, Xavier McIntosh, Diego Santiago-Rodriguez and me' },
  { label: 'Built with', value: 'Unity 6, URP and the Input System' },
  { label: 'Milestone', value: 'Fall 2026 senior capstone. Playable alpha released December 9.' },
] as const;

const team = [
  { title: 'Vivian', body: 'Terrain generation, downhill momentum and the dragon’s original fireball swarming.' },
  { title: 'Xavier McIntosh', body: 'Combat, spell projectiles, aim assist and trinket loot tables.' },
  { title: 'Ibrahim Shaheed', body: 'Water meter, health HUD and water regeneration at oases.' },
  { title: 'Diego Santiago-Rodriguez', body: 'Pause menu, trinket inventory, achievements and an early dragon navigation and health prototype.' },
];

const contributions = [
  {
    title: 'Main menu and startup',
    body: 'I added skippable intro screens and a spinning lizard for the loading screen. I connected display settings to Diego’s pause menu and added a dyslexia-friendly font option and a setting that hides the spider’s legs.',
  },
  {
    title: 'Dragon encounter',
    body: 'I wired up the arena, added weak-spot hit detection and tuned how the fireballs turn and how long water drops last.',
  },
  {
    title: 'Movement and camera',
    body: 'I tuned ground snap so the lizard stays on the dune while sliding downhill, and fixed wall and camera collisions.',
  },
  {
    title: 'Production setup',
    body: 'I set up the shared Unity folders and a sandbox scene for each teammate. When Git line-ending conversion damaged a terrain asset, I restored it and updated the repository’s file attributes.',
  },
];

export default function LizardWizardPage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={<p>For our five-person desert platformer, I built the startup screens, worked on the dragon encounter and fixed how the lizard slides down dunes.</p>}
        hero={
          <LightboxLocalVideo
            src="/media/lizard-wizard"
            poster="/media/lizard-wizard-poster"
            title="Lizard Wizard gameplay and predator sensing AI overview"
            triggerLabel="Play Lizard Wizard overview"
            className="aspect-video h-auto w-full object-cover"
            roundedClassName="rounded-none"
          />
        }
        heroCaption="Slide across the dunes to deliver water before your hat runs dry. The spider sequence shows an earlier sensing prototype."
        glance={glance}
      />

      <CaseStudyBody>
        <Section id="contribution" title="What I built">
          <CardGrid items={contributions} columns={2} />
          <ActionLinks links={[{ href: 'https://youtu.be/mwi88rrtq5g', label: 'Watch the startup screens' }]} />
        </Section>
        <Section id="team" title="Team credits">
          <CardGrid items={team} columns={2} />
          <DeepDive summary="Earlier prototype on spider vision and hearing">
            <Prose>
              <p id="predator-ai">For my first spider prototype I checked distance and view angle before casting a ray for line of sight. The diagram shows my original 75/25 pounce-or-retreat design. In the later build, hearing sends the spider to investigate the sound and sight triggers a chase.</p>
            </Prose>
            <Figure caption="My early state diagram for the spider. The later build separates hearing from sight.">
              <LightboxImage src="/images/projects/lizard-wizard/spider-ai-state-machine.jpg" alt="Early spider design with a 75% pounce and 25% retreat split" width={1122} height={1402} className="h-auto w-full" roundedClassName="rounded-none" />
            </Figure>
          </DeepDive>
          <ActionLinks links={[{ href: 'https://primenuggets.github.io/Production-Blog/', label: 'Read the production blog' }]} />
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
