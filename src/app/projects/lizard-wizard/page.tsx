import { ActionLinks, CardGrid, CaseStudyHeader, CaseStudyShell, Section } from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import { getProject, projectMetadata } from '@/content/project-helpers';

const slug = 'lizard-wizard' as const;
const menuVideo = 'mwi88rrtq5g';

export const metadata = projectMetadata(
  slug,
  'A five-person Unity capstone. I built the startup flow and worked on the dragon encounter and movement polish.'
);

const glance = [
  { label: 'My role', value: getProject(slug).role },
  { label: 'Team', value: 'Ibrahim Shaheed, Vivian, Xavier McIntosh, Diego Santiago-Rodriguez and me' },
  { label: 'Built with', value: 'Unity 6 (URP), new Input System, GitHub feature-branch workflow' },
  { label: 'Milestone', value: 'Senior capstone, fall 2026. Playable alpha released December 9.' },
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
        lede={
          <p>
            Surf down dunes and carry water in your hat to thirsty critters before it runs dry. I built the startup flow and worked on
            the dragon encounter and movement polish for our five-person capstone.
          </p>
        }
        hero={
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${menuVideo}?playsinline=1`}
            title="Lizard Wizard main menu and startup screens"
            className="aspect-video w-full bg-black"
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="encrypted-media; picture-in-picture; web-share"
            allowFullScreen
          />
        }
        heroBleed
        heroCaption={
          <a className="inline-flex min-h-11 items-center underline underline-offset-4" href={`https://youtu.be/${menuVideo}`}>
            Watch the main menu and startup screens on YouTube
          </a>
        }
        glance={glance}
      />

      <CaseStudyBody>
        <Section id="team" title="Team credits">
          <CardGrid items={team} columns={2} />
        </Section>

        <Section id="contribution" title="What I built">
          <CardGrid items={contributions} columns={2} />
        </Section>

        <Section id="blog" title="Production blog">
          <ActionLinks links={[{ href: 'https://primenuggets.github.io/Production-Blog/', label: 'Read the production blog', primary: true }]} />
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
