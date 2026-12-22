import { ActionLinks, CaseStudyHeader, CaseStudyShell, Prose, Section } from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import { projectMetadata } from '@/content/project-helpers';

const slug = 'the-last-paycheck' as const;

export const metadata = projectMetadata(
  slug,
  'A proposal for a 2D survival game set in 2050. A father has to cover rent and medicine with gig work while prices change overnight.'
);

const glance = [
  { label: 'My role', value: 'Solo narrative and systems designer' },
  { label: 'Focus', value: 'Economic pressure, unstable work and family trade-offs' },
  { label: 'Deliverable', value: 'Game proposal with design document v0.0.1' },
  { label: 'Status', value: 'Concept for PC, May 2025. No playable build.' },
] as const;

export default function TheLastPaycheckPage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={
          <p>
            I designed a survival game around a choice a father faces after a day of gig work. Does he pay rent or buy medicine for his daughter?
          </p>
        }
        actions={
          <ActionLinks
            links={[
              {
                href: 'https://docs.google.com/document/d/1JTBtBdJxqJtGmq32sABKRfg9poBi-yePNI8TkbjgvEI/edit?usp=sharing',
                label: 'Read the proposal and game design document',
                primary: true,
              },
            ]}
          />
        }
        glance={glance}
      />

      <CaseStudyBody>
        <Section id="focus" title="One day in 2050">
          <Prose>
            <p>
              You spend the day working a gig. In the evening, you have to fit groceries, bills and time with your four-year-old
              daughter into what’s left of your pay and energy.
            </p>
            <p>
              Waiting until tomorrow is a gamble. Prices can rise overnight, so the money you set aside for medicine
              might no longer cover it.
            </p>
          </Prose>
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
