import {
  ActionLinks,
  CardGrid,
  CaseStudyHeader,
  CaseStudyShell,
  DeepDive,
  Figure,
  MediaGrid,
  Prose,
  Section,
} from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import LightboxImage from '@/components/lightbox-image';
import LightboxVideo from '@/components/lightbox-video';
import { projectMetadata } from '@/content/project-helpers';

const slug = 'the-signal' as const;

export const metadata = projectMetadata(
  slug,
  'Systems and narrative design for a sci-fi co-op board game: modular exploration, evolving enemies, class customisation and an insight-card story system.'
);

const glance = [
  { label: 'My role', value: 'Insight cards, story, component art and shared work on enemies and equipment' },
  { label: 'Team', value: 'Georgi Tsvetanski, Alex Jeffries and Zefran Jehle' },
  { label: 'Format', value: 'Physical sci-fi board game, built over one semester' },
  { label: 'Result', value: 'A complete playable build, tested and revised with the team' },
] as const;

const pillars = [
  {
    title: 'Reveal a room',
    body: 'Roll the dice shown on the room card to place enemies, equipment and an Insight token on the grid.',
  },
  {
    title: 'Reach the token',
    body: 'The first player to reach it draws an Insight card. Each one reveals part of the story and earns its holder a victory point.',
  },
  {
    title: 'Face the Corpus',
    body: 'After four sets of rooms the team fights the final boss together. The survivors then compare scores, so it matters who got to the logs first.',
  },
];

const stockIds =
  '1337241987, 1242619877, 539383063, 1420474354, 796495238, 531304463, 971053543, 644836659, 507100069, 623844078, 709447241, 1388930014, 1219422605, 554417793, 916383953, 1242256513, 1109927530, 734301646, 694200398, 701509136, 589381035, 1128312251, 585248097, 1264785348, 760621412, 471882847, 1092308462, 660353982, 597507260, 702464453, 1254781232, 1358880054, 706733728, 1063203575, 507117639, 465328661, 316028652, 921974697';

export default function TheSignalPage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={
          <p>
            I wrote the ship’s logs for our sci-fi board game and made them worth fighting over. You need your teammates to survive, but only one of you can score each log.
          </p>
        }
        hero={
          <LightboxImage
            src="/images/TheSignal_BoardGame_Done_Showcase.png"
            alt="The finished Signal board game laid out for play"
            width={1400}
            height={900}
            priority
            className="h-auto w-full"
            roundedClassName="rounded-none"
          />
        }
        heroCaption="The finished game."
        glance={glance}
      />

      <CaseStudyBody>
        <Section id="design" title="Who gets the log?">
          <CardGrid items={pillars} />
          <Figure caption="Team walkthrough of the game.">
            <div className="aspect-video">
              <LightboxVideo
                embedUrl="https://www.youtube.com/embed/vf-XuVHubbk"
                thumbnailUrl="https://img.youtube.com/vi/vf-XuVHubbk/maxresdefault.jpg"
                title="The Signal team walkthrough"
                className="h-full w-full object-cover"
                roundedClassName="rounded-none"
              />
            </div>
          </Figure>
        </Section>

        <Section
          id="narrative"
          title="Story and visuals"
          intro={
            <>
              <p>
                I wrote the Insight cards and designed the room tiles, tokens and card layouts in Photoshop with licensed Adobe Stock art.
                I also airbrushed the physical pieces.
              </p>
              <p>
                Alex Jeffries came up with the game and designed the boss fight. Zefran Jehle made the player sheet art,
                printed and cut the components and organised playtests. We worked together on enemy behaviour and equipment.
              </p>
            </>
          }
        >
          <DeepDive summary="Board layout and Photoshop screenshot">
            <MediaGrid>
              <Figure caption="The board and room layout.">
                <LightboxImage src="/images/TheSignal_Board.png" alt="The Signal board and room layout" width={1400} height={900} className="h-auto w-full" roundedClassName="rounded-none" />
              </Figure>
              <Figure caption="Building the board in Photoshop.">
                <LightboxImage src="/images/TheSignal_PhotoshopBoardCreation.png" alt="Creating The Signal board in Photoshop" width={1400} height={900} className="h-auto w-full" roundedClassName="rounded-none" />
              </Figure>
            </MediaGrid>
          </DeepDive>
        </Section>

        <Section id="balance" title="Rules and playtest material">
          <DeepDive summary="Monsters, equipment and enemy stats">
            <MediaGrid>
              <Figure caption="Monster designs.">
                <LightboxImage src="/images/TheSignal_Monsters-scaled.png" alt="The Signal monster design sheet" width={1400} height={900} className="h-auto w-full" roundedClassName="rounded-none" />
              </Figure>
              <Figure caption="Equipment and enemy sheet.">
                <LightboxImage src="/images/TheSignal_Equipment_EnemySheet.png" alt="The Signal equipment and enemy sheet" width={1400} height={900} className="h-auto w-full" roundedClassName="rounded-none" />
              </Figure>
            </MediaGrid>
          </DeepDive>
          <ActionLinks
            links={[
              { href: 'https://docs.google.com/spreadsheets/d/1lhhB8pDsiwd-MkOLUejhbkQfkNkfXh6KfUYBQohW_Mk/edit?gid=0#gid=0', label: 'Balancing sheet' },
              { href: 'https://docs.google.com/document/d/18TgjQ83h_Q6F8Q9KVB6a97QQQzh9wcs-PznotlDIVQ0/edit?tab=t.0', label: 'Design document' },
              { href: 'https://docs.google.com/presentation/d/1bfBJ6skJa0pFTh2KjSEqbHBgYkYuR89TeZupIfUqqG8/edit?slide=id.g35076292f3f_3_305#slide=id.g35076292f3f_3_305', label: 'Presentation' },
            ]}
          />
          <DeepDive summary="Image credits (Adobe Stock)">
            <Prose>
              <p>Licensed from Adobe Stock; search each ID on stock.adobe.com.</p>
              <p className="break-words text-sm">{stockIds}.</p>
            </Prose>
          </DeepDive>
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
