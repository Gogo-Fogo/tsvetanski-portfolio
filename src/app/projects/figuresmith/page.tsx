import { ActionLinks, CaseStudyHeader, CaseStudyShell, DeepDive, Section } from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import LightboxVideo from '@/components/lightbox-video';
import { projectMetadata } from '@/content/project-helpers';

const slug = 'figuresmith' as const;

export const metadata = projectMetadata(
  slug,
  'I founded Figuresmith LLC as a figurine studio after a 2024 Concept Track grant, combining 3D printing, hand painting, LEDs and custom electronics.'
);

const shorts = [
  { id: 'CxWfmaZat_g', title: 'Wiring the LEDs in Kratos' },
  { id: 'IJKsUegf6xo', title: 'The Ghost of Sparta, lit up' },
  { id: 'rR83laKg7MM', title: 'Esquie resin diorama' },
  { id: 'APO4Cfk-8G0', title: 'Miniature portrait in progress' },
  { id: 'UAwoRD7nFaY', title: 'Kratos vs. Ares paintwork' },
  { id: 'MEPPntSmgoE', title: 'Ares behind the scenes' },
  { id: '0Agb3PO1sgs', title: 'Lighting the Ares base' },
];

function FigureClips({ clips }: { clips: typeof shorts }) {
  return (
    <ul className="mx-auto grid max-w-2xl grid-cols-2 gap-3 p-3">
      {clips.map(({ id, title }) => (
        <li key={id}>
          <div className="mx-auto aspect-[9/16] w-full max-w-[30vh] overflow-hidden rounded-[var(--radius-md)] bg-black">
            <LightboxVideo
              embedUrl={`https://www.youtube.com/embed/${id}`}
              thumbnailUrl={`https://img.youtube.com/vi/${id}/hqdefault.jpg`}
              portrait
              title={title}
              roundedClassName="rounded-none"
            />
          </div>
          <p className="mx-auto mt-2 max-w-[30vh] text-sm">{title}</p>
        </li>
      ))}
    </ul>
  );
}

const glance = [
  { label: 'My role', value: 'Founder, owner and independent maker' },
  { label: 'Milestone', value: 'Formed Figuresmith LLC with support from a 2024 Concept Track grant' },
  { label: 'Process', value: 'FDM and resin printing, finishing, LEDs, custom controls' },
  { label: 'Status', value: 'The LLC closed. I still make figures as a hobby and side business.' },
] as const;

export default function FiguresmithPage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={
          <p>
            I print and paint figurines, then wire LEDs and custom buttons into the pieces that light up.
          </p>
        }
        hero={<FigureClips clips={shorts.slice(0, 2)} />}
        glance={glance}
      />

      <CaseStudyBody>
        <Section
          id="videos"
          title="From the workbench"
          intro={<p>I use both FDM and resin printers. I prime the pieces, build up colour in layers and paint in the wear on the surfaces.</p>}
        >
          <DeepDive summary="Five more clips of painting, lighting and finished pieces">
            <FigureClips clips={shorts.slice(2)} />
          </DeepDive>
        </Section>
        <Section
          id="work"
          title="The studio"
          intro={<p>I closed the LLC when I couldn’t fit it around school. I post work in progress as @v4n_gogo.</p>}
        >
          <ActionLinks links={[
            { href: 'https://www.youtube.com/@v4n_gogo', label: 'Figuresmith on YouTube' },
            { href: 'https://www.instagram.com/v4n_gogo/', label: 'Figuresmith on Instagram' },
            { href: 'https://shadygrove.usmd.edu/academics/faq', label: 'Shady Grove Concept Track' },
          ]} />
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
