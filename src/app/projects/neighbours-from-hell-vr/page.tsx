import { CardGrid, CaseStudyHeader, CaseStudyShell, Figure, MediaGrid, Prose, Section } from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import LightboxImage from '@/components/lightbox-image';
import LightboxLocalVideo from '@/components/lightbox-local-video';
import { projectMetadata } from '@/content/project-helpers';

const slug = 'neighbours-from-hell-vr' as const;

export const metadata = projectMetadata(
  slug,
  'An unofficial VR fan remake of Neighbours from Hell in Unity 6: walk through the house and set each prank with your own hands. Three levels so far.'
);

const glance = [
  { label: 'My role', value: 'Solo project: direction, VR interaction design and review. AI coding agents wrote much of the code.' },
  { label: 'Built with', value: 'Unity 6, OpenXR and Blender' },
  { label: 'Made for', value: 'PC VR and Quest 3. A desktop version runs with keyboard and mouse.' },
  { label: 'Status', value: 'Three levels playable: The First Trick, TV Afternoon and Birthday Surprises' },
] as const;

const imageBase = '/images/projects/neighbours-from-hell-vr';

const hands = [
  { file: 'cushion', alt: 'Woody’s hand laying a whoopee cushion on the armchair', caption: 'Lay the whoopee cushion on his armchair.' },
  { file: 'saw', alt: 'Woody’s hand sawing through a leg of the plaid armchair', caption: 'Saw back and forth until the armchair leg gives way.' },
  { file: 'portrait', alt: 'The mother’s portrait with a moustache and a ring drawn around one eye', caption: 'Draw on the portrait of his mum with a marker.' },
  { file: 'aerial', alt: 'Woody bending the aerial on top of the television', caption: 'Bend the TV aerial until the picture breaks up.' },
  { file: 'microwave', alt: 'Egg bursting out of the kitchen microwave', caption: 'Put an egg in the microwave, shut the door and press start.' },
  { file: 'watch', alt: 'Woody’s wristwatch showing the neighbour’s face and a thought bubble', caption: 'Raise your wrist. The watch shows the neighbour and what he plans to do next.' },
];

const making = [
  {
    title: 'Sprites into 3D',
    body: 'I turned the original 2D props into models with image-to-3D tools running on my own PC, then repaired their shapes and textures in Blender.',
  },
  {
    title: 'The neighbour’s acting',
    body: 'His animations follow the original drawings: the same poses, held for the same time. He has four sets of eyes and his face turns red when he loses his temper.',
  },
  {
    title: 'Getting caught',
    body: 'He walks his own routine through the house and listens for footsteps. Hide in the wardrobe or he will chase you.',
  },
  {
    title: 'Testing',
    body: 'Automated runs play all three levels from start to finish with simulated hands. They catch pranks that stop working after a change.',
  },
];

export default function NeighboursFromHellVrPage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={<p>I’m remaking the 2003 PC game in VR. You walk around the neighbour’s house as Woody and set up every prank by hand.</p>}
        hero={
          <LightboxLocalVideo
            src="/media/neighbours"
            poster="/media/neighbours-poster"
            title="Neighbours From Hell: PC original and VR remake"
            popupCaption="Music: “Swing is the Answer” by Diego Nava (Mixkit)."
            triggerLabel="Play the comparison"
            className="aspect-video h-auto w-full object-cover"
            roundedClassName="rounded-none"
          />
        }
        heroCaption="PC original on the left, VR remake on the right. I recorded the remake on a PC with scripted hand movements, outside a headset."
        glance={glance}
      />

      <CaseStudyBody>
        <Section id="house" title="The same house, built in 3D">
          <Prose>
            <p>The original shows the whole house from the side, like a doll’s house. In VR you stand inside it, so every room needed four walls, a ceiling and stairs you can climb.</p>
          </Prose>
          <MediaGrid columns={2}>
            <Figure caption="PC original. Art from the 2020 re-release.">
              <LightboxImage src={`${imageBase}/house-original.webp`} alt="Side view of the hand-painted house in the PC original" width={1600} height={900} className="h-auto w-full" roundedClassName="rounded-none" />
            </Figure>
            <Figure caption="VR remake, with the front wall removed for the camera.">
              <LightboxImage src={`${imageBase}/house-remake.webp`} alt="The same rooms and furniture as 3D models in the VR remake" width={1600} height={900} className="h-auto w-full" roundedClassName="rounded-none" />
            </Figure>
          </MediaGrid>
        </Section>

        <Section id="hands" title="Pranks you do by hand">
          <Prose>
            <p>In the PC game you click and Woody does the work. Here you do it yourself while listening for his footsteps.</p>
          </Prose>
          <MediaGrid columns={2}>
            {hands.map(({ file, alt, caption }) => (
              <Figure key={file} caption={caption}>
                <LightboxImage src={`${imageBase}/${file}.webp`} alt={alt} width={1600} height={900} className="h-auto w-full" roundedClassName="rounded-none" />
              </Figure>
            ))}
          </MediaGrid>
        </Section>

        <Section id="making" title="How I made it">
          <CardGrid items={making} columns={2} />
          <Figure wide caption="The birthday cake from level three, in the original and in the remake.">
            <LightboxImage src={`${imageBase}/birthday-cake.webp`} alt="A cake exploding in the neighbour’s face, in 2D on the left and 3D on the right" width={1600} height={900} className="h-auto w-full" roundedClassName="rounded-none" />
          </Figure>
          <Prose>
            <p>
              <small>
                This is an unofficial fan project and has no download. JoWooD made Neighbours from Hell in 2003, and HandyGames re-released it in 2020 as
                Neighbours back From Hell. The characters, original art and game sounds belong to their owners, who have no part in this remake.
              </small>
            </p>
          </Prose>
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
