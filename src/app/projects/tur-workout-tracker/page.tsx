import LightboxImage from '@/components/lightbox-image';
import { CardGrid, CaseStudyHeader, CaseStudyShell, DeepDive, Prose, Section } from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import LightboxLocalVideo from '@/components/lightbox-local-video';
import { projectMetadata } from '@/content/project-helpers';

const slug = 'tur-workout-tracker' as const;

export const metadata = projectMetadata(
  slug,
  'A local-first iPhone workout log, live on the App Store, with a Garmin Connect IQ companion. Solo product: design, engineering, catalog and website.'
);

const glance = [
  { label: 'My role', value: 'Solo: product, iOS app, watch app, data, brand and website' },
  { label: 'Built with', value: 'Swift, SwiftUI, SwiftData, HealthKit, Garmin Connect IQ (Monkey C), Cloudflare Workers' },
  { label: 'Scale', value: '800+ bundled exercises' },
  { label: 'Status', value: 'Live on the iPhone App Store (1.0.1, December 2026); Garmin companion listed on Connect IQ' },
] as const;

const features = [
  {
    title: 'Race mode',
    body: 'For hybrid races, each station splits into work and transition on a wall-clock timer, with a live gap against a ghost of your previous attempt.',
  },
  {
    title: 'Progress you can see',
    body: 'A front-and-back muscle-load body map, a weekly photo timeline, estimated one-rep-max records and a shareable year in review, all computed on the phone.',
  },
  {
    title: 'Share and export',
    body: 'Plans share as an image card with a QR code. Workout history can be exported as CSV or a complete backup.',
  },
];

const engineering = [
  {
    title: 'Local-first records',
    body: 'Workout records live in SwiftData on the phone, with atomic commits and migration recovery copies. The app also includes accounts and online backups.',
  },
  {
    title: 'One set of training rules',
    body: 'Training rules live in a separate GymCore Swift package. The Garmin app mirrors the same rules (next-set rotation, rest, set validation, volume) so phone and watch agree.',
  },
  {
    title: 'A real Garmin activity',
    body: "Garmin watches don't run watchOS, so the companion is a Connect IQ app in Monkey C. It records a real Strength Training activity in Garmin Connect and syncs sets and timers with the phone over a versioned message link.",
  },
  {
    title: 'Licensed catalog',
    body: 'The exercise catalog is normalised from openly licensed sources, keeps per-entry licence metadata, and merges duplicates so renamed exercises keep their history.',
  },
];

export default function TurWorkoutTrackerPage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={<p>I built an iPhone workout log that keeps my history when I switch gyms and syncs sets and rest timers with my Garmin.</p>}
        hero={
          <div className="mx-auto grid max-w-[34rem] grid-cols-2 items-center gap-1 bg-black">
            <LightboxLocalVideo
              src="/media/tur"
              poster="/media/tur-poster"
              title="TUR workout logging and Garmin companion"
              triggerLabel="Play reel"
              portrait
              className="aspect-[9/16] h-auto w-full object-contain"
              roundedClassName="rounded-none"
            />
            <LightboxImage src="/media/tur-garmin" alt="Garmin watch showing bench press weight and reps in the TUR product reel" width={1080} height={1920} className="h-auto w-full" roundedClassName="rounded-none" />
          </div>
        }
        heroCaption="The set logger and Garmin companion as shown in my product reel. TUR is live on the iPhone App Store."
        glance={glance}
      />

      <CaseStudyBody>
        <Section id="features" title="Changing gyms mid-plan">
          <Prose>
            <p>I save the equipment at each gym. If a machine is missing, TUR ranks substitutes by the muscles they use, the type of work and the movement pattern. The substitution leaves past sessions intact.</p>
            <p>Each session starts with my last numbers. When the watch sends heart rate data, the rest timer can end once my pulse reaches the recovery target.</p>
          </Prose>
          <DeepDive summary="Race timing, progress and exports">
            <CardGrid items={features} />
          </DeepDive>
        </Section>

        <Section
          id="engineering"
          title="Keeping phone and watch in sync"
          intro={
            <pre className="whitespace-pre-wrap [overflow-wrap:anywhere] rounded-[var(--radius-sm)] border border-[var(--border)] bg-[var(--surface)] p-4 font-mono text-sm leading-relaxed">
              {'feature views → feature controllers\n→ GymCore rules and projections\n→ repository (named actions) → SwiftData records\n→ after commit: Health, notifications, Garmin link'}
            </pre>
          }
        >
          <CardGrid items={engineering} columns={2} />
        </Section>

        <Section id="status" title="Where it stands">
          <Prose>
            <p>
              TUR 1.0 went live on the <a href="https://apps.apple.com/app/id6824576348" target="_blank" rel="noreferrer">App Store</a> on December 30, 2026, with 1.0.1 following the next day. The Garmin companion is listed on the{' '}
              <a href="https://apps.garmin.com/apps/0d792d60-3471-4eab-bb92-4a1aa06f0a7a" target="_blank" rel="noreferrer">
                Connect IQ Store
              </a>
              . I’m still testing device sync on real watches. The <a href="https://tur-app.tur-gym-georgi.workers.dev/">TUR product site</a> includes interactive demos with example data.
            </p>
          </Prose>
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
