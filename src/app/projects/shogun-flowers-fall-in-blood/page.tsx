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
import LightboxVideo from '@/components/lightbox-video';
import { projectMetadata } from '@/content/project-helpers';

const slug = 'shogun-flowers-fall-in-blood' as const;

export const metadata = projectMetadata(
  slug,
  'I built a Unity tactics RPG for portrait screens. The March 2026 recording shows how dragging a unit previews its attack range in Courtyard Ambush.'
);


const glance = [
  { label: 'My role', value: 'Solo designer and developer' },
  { label: 'Built with', value: 'Unity; Aseprite and PixelLab for sprites; Gemini for portrait ideation' },
  { label: 'Focus', value: 'Targeting, attack range and turn order in portrait mode' },
  { label: 'Status', value: 'In development. Footage from the March 2026 prototype.' },
] as const;

export default function ShogunPage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={
          <p>
            I built a Unity tactics game where you drag a fighter across the board to see who’s in range before you let go.
          </p>
        }
        hero={
          <div className="mx-auto grid max-w-[34rem] grid-cols-2 items-center gap-1 bg-black">
            <LightboxLocalVideo
              src="/media/shogun-battle"
              poster="/media/shogun-battle-poster"
              title="Courtyard Ambush, March 2026"
              triggerLabel="Play battle"
              portrait
              className="aspect-[9/16] object-contain"
              roundedClassName="rounded-none"
            />
            <LightboxImage
              src="/media/shogun-battle-turn"
              alt="Ronin Footman’s turn with two enemies left in the courtyard"
              width={672}
              height={1196}
              className="h-auto w-full"
              roundedClassName="rounded-none"
            />
          </div>
        }
        heroCaption="Courtyard Ambush, March 2026. Kuro’s targeting circle on the left and the enemy turn later in the same battle on the right."
        glance={glance}
      />

      <CaseStudyBody>
        <Section
          id="before-after"
          title="Fitting a battle on a phone"
        >
          <Split
            media={
              <Figure caption="The original May 2025 prototype, kept as a reference point.">
                <div className="aspect-video">
                  <LightboxVideo
                    embedUrl="https://www.youtube.com/embed/mTIhaiYbRDk"
                    thumbnailUrl="https://img.youtube.com/vi/mTIhaiYbRDk/maxresdefault.jpg"
                    title="Shogun: Flowers Fall in Blood, May 2025 prototype"
                    className="h-full w-full object-cover"
                    roundedClassName="rounded-none"
                  />
                </div>
              </Figure>
            }
          >
            <p>
              In my May 2025 prototype it was hard to tell what would happen when you released a unit.
              I rebuilt the interface around one fight. The top bar shows whose turn it is, the range circle moves
              with the fighter and damage numbers appear over the target.
            </p>
          </Split>
        </Section>

        <Section
          id="support-scenes"
          title="Summons and barracks"
        >
          <DeepDive summary="Watch the March 2026 menu prototypes">
            <MediaGrid>
              <Figure caption="Summon screen: banner layout and featured-unit framing (March 25, 2026).">
                <LightboxLocalVideo
                  src="/media/shogun-summons"
                  poster="/media/shogun-summons-poster"
                  triggerLabel="Play summons"
                  portrait
                  title="Shogun summon screen prototype"
                  className="mx-auto aspect-[9/16] max-h-[52dvh] bg-black"
                  roundedClassName="rounded-none"
                />
              </Figure>
              <Figure caption="Barracks browsing and settings after the cleanup (March 25, 2026).">
                <LightboxLocalVideo
                  src="/media/shogun-barracks"
                  poster="/media/shogun-barracks-poster"
                  triggerLabel="Play barracks"
                  portrait
                  title="Shogun barracks and settings prototype"
                  className="mx-auto aspect-[9/16] max-h-[52dvh] bg-black"
                  roundedClassName="rounded-none"
                />
              </Figure>
            </MediaGrid>
          </DeepDive>
        </Section>

        <Section
          id="pipeline"
          title="Character art"
          intro={
            <p>
              For the March prototype I used Gemini to try portrait ideas and PixelLab for the first sprites and animations.
              I cleaned up the frames in Aseprite and tested them on the Ronin Footman in Unity.
            </p>
          }
        >
          <ActionLinks
            links={[
              { href: 'https://docs.google.com/document/d/1H1RVHiRcTWC9bKdPeEIab16GYU6gXJxJ2aQxmZIGaZg/edit?tab=t.0#heading=h.p4vrpp5ibll6', label: 'Working GDD (Google Doc)' },
            ]}
          />
          <DeepDive summary="Early 2025 systems research board">
            <Figure caption="Research board from the 2025 analysis phase.">
              <LightboxImage
                src="/images/ShogunFlowersFallinBlood_HW_NarutoBlazing_Showcase_Example.png"
                alt="Early Shogun systems research board"
                width={1400}
                height={900}
                className="h-auto w-full"
                roundedClassName="rounded-none"
              />
            </Figure>
          </DeepDive>
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
