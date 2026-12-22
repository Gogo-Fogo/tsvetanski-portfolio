import { CardGrid, CaseStudyHeader, CaseStudyShell, DeepDive, Figure, MediaGrid, Section, Split } from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import LightboxImage from '@/components/lightbox-image';
import LightboxLocalVideo from '@/components/lightbox-local-video';
import LightboxVideo from '@/components/lightbox-video';
import { projectMetadata } from '@/content/project-helpers';

const slug = 'shinobi-story-2' as const;

export const metadata = projectMetadata(
  slug,
  'A small team is making the follow-up to Shinobi Story in its own Rust and Bevy engine. I build the characters, their jutsu and the AI duels, and work on movement with Christopher.'
);

const IMG = '/images/projects/shinobi-story-2';

const glance = [
  { label: 'My role', value: 'Co-owner. Characters, jutsu and duels, and movement with Christopher' },
  { label: 'Team', value: 'Small team. Vlad: world, server and core combat. Christopher: movement, controls and camera' },
  { label: 'Built with', value: 'Rust, Bevy, custom shaders, Python and Blender' },
  { label: 'Status', value: 'In development. Moved to our own engine in November 2026' },
] as const;

const toc = [
  { id: 'team', label: 'Who does what' },
  { id: 'engine', label: 'From Unreal to our own engine' },
  { id: 'creator', label: 'Character creator' },
  { id: 'look', label: 'Finding the look' },
  { id: 'movement', label: 'Movement' },
  { id: 'jutsu', label: 'Jutsu' },
  { id: 'combat', label: 'Taijutsu and duels' },
  { id: 'opening', label: 'Anime opening' },
];

const team = [
  {
    title: 'Georgi: characters and how they fight',
    body: 'Character creator and wardrobe, the painted cel-shaded look, hair, hands and faces, wall running and chakra leaps, Shadow Clone and Crow Flight, taijutsu animation, AI duels, and the training ground where we try it all.',
  },
  {
    title: 'Vlad: the world and the server',
    body: 'Terrain and map streaming, the in-game world editor, sky, clouds and weather, grass and lighting, the server behind multiplayer, the core combat rules, parties, inventory, chat and the main HUD.',
  },
  {
    title: 'Christopher: movement and controls',
    body: 'Movement together with me, first in Unreal and now in Rust. Controller support, tree jumping, camera controls, and NPCs that turn their heads to look.',
  },
];

const movement = [
  {
    title: 'Walls and ceilings',
    body: 'Sprint at a wall and you run up it. Trunks, corners and ceilings work too. "Up" turns with the surface, and the camera follows without swapping left and right.',
  },
  {
    title: 'Chakra leap',
    body: 'A tap reaches 24 yards. Holding for about a third of a second stretches it to 68. The game checks the whole arc first, so a leap stops at an obstacle and never passes through it.',
  },
  {
    title: 'Two jumps',
    body: 'The second is a flip. A press just before landing still counts, and so does one just after running off an edge.',
  },
  {
    title: 'Code owns the position',
    body: 'Animation follows the movement code and never moves the character itself. The movement rules have their own automated tests, separate from the graphics.',
  },
];

const unrealLayers = [
  {
    title: 'Third-party base',
    body: "Dynamic gravity from a tutorial-derived plugin, OmniWalk for surface walking, and a marketplace targeting system. I didn't edit the originals.",
  },
  {
    title: 'My C++ on top',
    body: 'A query that scored leap targets by camera aim, input, distance and tags, plus components for target leaps, tree dashes and wall runs.',
  },
];

export default function ShinobiStory2Page() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={
          <p>
            A small team of us is making the follow-up to <a href="/projects/shinobi-story">Shinobi Story</a>. We started in Unreal, then decided
            to build our own engine in Rust with Bevy. I make the characters: how they look, how they move, and how they fight.
          </p>
        }
        hero={
          <LightboxVideo
            embedUrl="https://www.youtube.com/embed/T7-N6si_e1k"
            thumbnailUrl={`${IMG}/tech-demo-poster.webp`}
            title="Shinobi Story 2 technical demo"
            popupCaption={'How far the team has come. Music: "Kengeki" by PeriTune, CC BY 4.0, edited for length.'}
            className="aspect-video"
            roundedClassName="rounded-none"
          />
        }
        heroCaption={
          <>
            How far the team has come, all captured in the game.{' '}
            <a href="https://youtu.be/T7-N6si_e1k" target="_blank" rel="noreferrer">
              Watch on YouTube (1:35)
            </a>
            . Music:{' '}
            <a href="https://peritune.com/blog/2021/08/17/kengeki/" target="_blank" rel="noreferrer">
              &ldquo;Kengeki&rdquo; by PeriTune
            </a>
            ,{' '}
            <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">
              CC BY 4.0
            </a>
            , edited for length.
          </>
        }
        glance={glance}
      />

      <CaseStudyBody toc={toc}>
        <Section
          id="team"
          title="Who does what"
          intro={
            <p>
              My ninja run through Vlad&apos;s world, and his server carries their looks and jutsu to other players. Each feature starts as a
              written spec in our shared repository. My work goes to him as a pull request.
            </p>
          }
        >
          <CardGrid items={team} columns={3} />
          <MediaGrid>
            <Figure caption="Both halves together: two players on one server, each seen from their own game window.">
              <LightboxImage
                src={`${IMG}/rust-multiplayer.jpg`}
                alt="Two game windows side by side. Kuro Isana and Aki Mori stand facing each other in the village, each window showing the other player"
                width={1600}
                height={900}
                className="h-auto w-full"
                roundedClassName="rounded-none"
              />
            </Figure>
            <Figure caption="Vlad's world editor, placing a mesa from inside the running game.">
              <LightboxImage
                src={`${IMG}/rust-world-editor.jpg`}
                alt="World editor with a tool list, a row of landform stamps and a wireframe preview over a new red-sided mesa"
                width={1600}
                height={900}
                className="h-auto w-full"
                roundedClassName="rounded-none"
              />
            </Figure>
          </MediaGrid>
        </Section>

        <Section
          id="engine"
          title="From Unreal to our own engine"
          intro={
            <>
              <p>
                In Unreal Engine 5 I had a character creator and a rough shadow clone: a stock mannequin that wandered off and disappeared.
                Christopher and I worked on the movement together, with wall running and leaps in C++. Then we decided to build our own engine in Rust, with Bevy underneath. The first commit is from 29
                November 2026.
              </p>
              <p>
                The Unreal code couldn&apos;t come along, and neither could assets licensed only for Unreal. The designs could. I rebuilt the
                creator and the clone, which now wears your face and follows you up a wall. Christopher and I are porting the movement and
                improving it as we go.
              </p>
            </>
          }
        >
          <MediaGrid>
            <Figure caption="Before: my character creator in Unreal, version 17.">
              <LightboxImage
                src={`${IMG}/character-creator-in-engine.jpg`}
                alt="Unreal version of the character creator, with hanging parchment talismans, a slider banner and a Confirm Ninja stamp"
                width={863}
                height={487}
                className="h-auto w-full"
                roundedClassName="rounded-none"
              />
            </Figure>
            <Figure caption="Now: the same talisman design in our Rust engine, with new characters.">
              <LightboxImage
                src={`${IMG}/rust-creator-hair.jpg`}
                alt="Rust version of the character creator on the hair page, with a cel-shaded ninja in close-up"
                width={1600}
                height={900}
                className="h-auto w-full"
                roundedClassName="rounded-none"
              />
            </Figure>
          </MediaGrid>
          <DeepDive summary="More from the Unreal version">
            <CardGrid items={unrealLayers} columns={2} />
            <MediaGrid>
              <Figure caption="The Unreal creator in use (53 s, no sound).">
                <LightboxLocalVideo
                  src="/media/shinobi-creator"
                  poster="/media/shinobi-creator-poster"
                  title="Shinobi Story 2 character creator in Unreal"
                  triggerLabel="Play the Unreal walkthrough"
                  className="aspect-[1600/784] h-auto w-full object-cover"
                  roundedClassName="rounded-none"
                />
              </Figure>
              <Figure caption="The first shadow clones, in an Unreal test level.">
                <LightboxImage
                  src={`${IMG}/shadow-clone-prototype.jpg`}
                  alt="Unreal prototype with the player character and two shadow clones"
                  width={1600}
                  height={900}
                  className="h-auto w-full"
                  roundedClassName="rounded-none"
                />
              </Figure>
            </MediaGrid>
          </DeepDive>
        </Section>

        <Section id="creator" title="Character creator">
          <Split
            media={
              <Figure caption="One press of Randomize.">
                <LightboxImage
                  src={`${IMG}/rust-creator-randomize.jpg`}
                  alt="Character creator on the wardrobe page, showing a masked ninja with red hair, orange armour and a torn cape"
                  width={1600}
                  height={900}
                  className="h-auto w-full"
                  roundedClassName="rounded-none"
                />
              </Figure>
            }
          >
            <p>
              You pick a face, hair, build, outfit and dyes from paper talismans on a rope, then stamp the page to confirm. The ninja on the
              stage is the one that walks into the game, and the server checks the saved look before other players see it.
            </p>
            <p>
              I also made the pipeline behind it. Python and Blender scripts fit the hair, hands, faces and clothes to one skeleton, so a vest,
              a cape and a hairstyle from different sets can be worn together.
            </p>
          </Split>
        </Section>

        <Section id="look" title="Finding the look">
          <Split
            media={
              <Figure caption="Top: Before, Painted, Inked. Bottom: Dusk, Clean anime, Soft paint.">
                <LightboxImage
                  src={`${IMG}/look-study-faces.jpg`}
                  alt="The same blond ninja's face in six labelled shading styles, from flat color to heavy ink to orange evening light"
                  width={1920}
                  height={1728}
                  className="h-auto w-full"
                  roundedClassName="rounded-none"
                />
              </Figure>
            }
          >
            <p>
              My first shading didn&apos;t feel like the game&apos;s title art. So I kept the same face, hair and coat, changed only the shading,
              and compared five new versions with the old one. In the new ones, the hair casts a real shadow across the face.
            </p>
            <p>
              I liked the evening light in Dusk and the crisp face in Clean anime, so I combined them. That mix, Dusk anime, is now the game&apos;s
              default. Players can switch to the others in the graphics settings.
            </p>
          </Split>
          <Figure wide caption="The same six from further away, closer to how you see a character while playing.">
            <LightboxImage
              src={`${IMG}/look-study-outfits.jpg`}
              alt="The same ninja in a long purple coat, shown six times side by side in the six shading styles"
              width={1980}
              height={556}
              className="h-auto w-full"
              roundedClassName="rounded-none"
            />
          </Figure>
        </Section>

        <Section
          id="movement"
          title="Movement"
          intro={<p>A ninja game needs walls to be floors. Christopher and I worked these moves out in Unreal, and we&apos;re now bringing them to Rust and improving them.</p>}
        >
          <CardGrid items={movement} columns={2} />
          <MediaGrid>
            <Figure caption="Running up a wall.">
              <LightboxImage
                src={`${IMG}/rust-wall-run.jpg`}
                alt="Ninja in blue running straight up a stone wall with chakra flaring at the feet"
                width={1600}
                height={900}
                className="h-auto w-full"
                roundedClassName="rounded-none"
              />
            </Figure>
            <Figure caption="A chakra leap through the training forest.">
              <LightboxImage
                src={`${IMG}/rust-chakra-leap.jpg`}
                alt="Ninja flying between tall trees with two blue chakra trails behind the feet"
                width={1600}
                height={900}
                className="h-auto w-full"
                roundedClassName="rounded-none"
              />
            </Figure>
          </MediaGrid>
        </Section>

        <Section
          id="jutsu"
          title="Jutsu"
          intro={
            <p>
              Both techniques work in multiplayer. The server decides how many clones are out and when a flight ends, and automated tests check
              that with players connected to a real server.
            </p>
          }
        >
          <MediaGrid>
            <Figure caption="Shadow Clone: up to five copies in your own outfit. They follow your path, including up walls, and you can swap places with one.">
              <LightboxImage
                src={`${IMG}/rust-shadow-clones.jpg`}
                alt="A blond ninja in orange sprinting at the camera with five identical clones behind"
                width={1600}
                height={900}
                className="h-auto w-full"
                roundedClassName="rounded-none"
              />
            </Figure>
            <Figure caption="Crow Flight: the body breaks into eighty crows, flies for up to twelve seconds, and comes back together.">
              <LightboxImage
                src={`${IMG}/rust-crow-burst.jpg`}
                alt="A flock of black crows and loose feathers bursting out of a dark cloud on a rooftop"
                width={1600}
                height={900}
                className="h-auto w-full"
                roundedClassName="rounded-none"
              />
            </Figure>
          </MediaGrid>
        </Section>

        <Section id="combat" title="Taijutsu and duels">
          <Split
            media={
              <Figure caption="A duel in the training ground, with the play screen on.">
                <LightboxImage
                  src={`${IMG}/rust-duel-hud.jpg`}
                  alt="Two ninja trading blows in a duel, with health bars, a map and the key list on screen"
                  width={1600}
                  height={900}
                  className="h-auto w-full"
                  roundedClassName="rounded-none"
                />
              </Figure>
            }
          >
            <p>
              Punches and kicks chain into combos, and a hit to the head, body or leg gets its own reaction without freezing the fighter in
              place.
            </p>
            <p>
              Three AI ninja wait in the training ground. Challenge one and a flag drops, a countdown runs, and you fight inside a ring. Each
              has a different pace and combo length, and a beaten rival is back in five seconds for a rematch. For now, duels
              only run in the training ground.
            </p>
          </Split>
        </Section>

        <Section
          id="opening"
          title="Anime opening"
          intro={
            <p>
              I also made a 90-second opening in the style of an anime intro. I staged the shots in our engine with our own characters and moves,
              timed the cuts to the song, and drew extra effects on top, like the giant eye and the big splash.
            </p>
          }
        >
          <Figure
            wide
            caption="Song from the fan-made Shinobi Story opening by Loudcat and The Leaf Village, shared on the game's channel in 2022."
          >
            <LightboxVideo
              embedUrl="https://www.youtube.com/embed/yIT0B4gwmwQ"
              thumbnailUrl={`${IMG}/anime-opening-poster.webp`}
              title="Shinobi Story 2 anime opening"
              popupCaption="An anime-style opening made with the game's characters, moves and places."
              className="aspect-video"
              roundedClassName="rounded-none"
            />
          </Figure>
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
