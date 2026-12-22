import { CardGrid, CaseStudyHeader, CaseStudyShell, DeepDive, Prose, Section } from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import LightboxImage from '@/components/lightbox-image';
import { getProject, projectMetadata } from '@/content/project-helpers';

const slug = 'patapon-vr-the-first-beat' as const;

export const metadata = projectMetadata(
  slug,
  'Design concept for a VR rhythm-strategy prequel to Patapon: the player physically drums commands to lead an army. Not yet implemented.'
);

const glance = [
  { label: 'My role', value: 'Solo systems, interaction and narrative designer' },
  { label: 'Target', value: 'Meta Quest 3 and PCVR, Unity OpenXR' },
  { label: 'Design question', value: 'How physical drumming can command an army without tiring the player' },
  { label: 'Status', value: 'Design concept only (GDD 1.0, December 2025); not yet built' },
] as const;

const design = [
  {
    title: 'How hard should a hit be?',
    body: 'I put four drums at waist height and proposed a speed threshold above 2.0 m/s to ignore resting hands. I haven’t tested how tiring that would be over a full run.',
  },
  {
    title: 'Moving on the beat',
    body: 'The army would step on each beat. I proposed smoothing the motion of the chariot behind it so the player’s view wouldn’t lurch with every step.',
  },
  {
    title: 'Roguelite runs',
    body: 'Branching expedition maps across three biomes, with combat, resource, mystery and boss nodes, boons after clears, and a hub city that grows between runs.',
  },
  {
    title: 'Seal, don\'t kill',
    body: 'Each act ends with an Archfiend that must be sealed: break its host body, expose the spirit, capture it. In the second phase the audio distorts, so players rely on their internal rhythm.',
  },
];

const commands = [
  ['March', 'Pata · Pata · Pata · Pon'],
  ['Attack', 'Pon · Pon · Pata · Pon'],
  ['Defend', 'Chaka · Chaka · Pata · Pon'],
  ['Charge', 'Don · Don · Chaka · Chaka'],
  ['Miracle', 'Don · Don · Don · Don · Don'],
];

const roadmap = [
  { title: '1. Greybox', body: 'VR rig and hand tracking, four-drum velocity input, rhythm engine, chariot tow-rope movement.' },
  { title: '2. Core loop', body: 'Flag bearer and vanguard squad, March and Attack, one enemy type, win and loss.' },
  { title: '3. Feel', body: 'Chariot and titan models, sound sync, Fever visuals.' },
  { title: '4. Content', body: 'Weapons and runes, biome generation, encounters, the sealing mechanic.' },
];

export default function PataponVrPage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={
          <p>
            I designed a VR prequel to Sony’s Patapon where you lead an army by striking four drums on a chariot.
          </p>
        }
        hero={
          <LightboxImage
            src="/images/projects/patapon-vr/patapon-march.png"
            alt="Patapon warriors marching under a moonlit sky, official Patapon art"
            width={1280}
            height={720}
            priority
            className="h-auto w-full"
            roundedClassName="rounded-none"
          />
        }
        heroCaption="Official Patapon art, used as reference for the concept. Patapon is © Sony Interactive Entertainment."
        glance={glance}
      />

      <CaseStudyBody>
        <Section id="design" title="The design">
          <CardGrid items={design} columns={2} />
          <table className="w-full max-w-xl text-left text-sm">
            <caption className="pb-3 text-left">The four basic commands take four hits. Miracle takes five.</caption>
            <thead>
              <tr><th scope="col" className="pr-3">Command</th><th scope="col">Drum pattern</th></tr>
            </thead>
            <tbody>
              {commands.map(([name, pattern]) => (
                <tr key={name} className="border-b border-[var(--border)]">
                  <th scope="row" className="py-2 pr-3">{name}</th>
                  <td>{pattern}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <DeepDive summary="Planned build order">
            <CardGrid items={roadmap} columns={4} />
          </DeepDive>
          <Prose>
            <p>
              My <a href={getProject('gogos-ports').href}>New 3DS port of Patapon<span className="sr-only"> (external site)</span> ↗</a> is a separate project.
            </p>
            <p>
              <small>
                All images are from the official Patapon series and belong to Sony Interactive Entertainment and Japan Studio. This is a fan
                concept, not affiliated with or endorsed by Sony.
              </small>
            </p>
          </Prose>
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
