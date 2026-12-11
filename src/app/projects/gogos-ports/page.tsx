import { ActionLinks, CaseStudyHeader, CaseStudyShell, Prose, Section } from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import LightboxImage from '@/components/lightbox-image';
import { projectMetadata } from '@/content/project-helpers';

const slug = 'gogos-ports' as const;
const showcase = 'https://gogo-fogo.github.io/gogos-ports/';

export const metadata = projectMetadata(slug);

const glance = [
  { label: 'My role', value: 'Port development, testing and the web showcase' },
  { label: 'Target', value: 'New Nintendo 3DS XL' },
  { label: 'Testing', value: 'Azahar and New 3DS XL hardware' },
  { label: 'Status', value: 'In development' },
] as const;

export default function GogosPortsPage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={
          <p>
            I’m working on four fan ports for the New Nintendo 3DS XL: Patapon, Spore,
            Neighbours from Hell and NA2 Evolution.
          </p>
        }
        actions={<ActionLinks links={[{ href: showcase, label: 'Explore the ports', primary: true }]} />}
        hero={
          <LightboxImage
            src="/images/projects/gogos-ports/patapon-showcase.jpg"
            alt="Patapon gameplay on the top screen of the showcase’s New 3DS XL frame"
            width={1152}
            height={720}
            priority
            className="h-auto w-full"
            roundedClassName="rounded-none"
          />
        }
        heroCaption="Patapon gameplay captured in Azahar, shown in the web showcase’s console frame."
        glance={glance}
      />

      <CaseStudyBody>
        <Section id="porting" title="Porting to the handheld">
          <Prose>
            <p>
              For Patapon, I’m targeting the PSP original’s 30 FPS to preserve the animation and
              timing of the drum commands. The port adds stereoscopic 3D and touch navigation in
              Patapolis. For Spore, I started with Cell Stage and moved the Cell Editor’s part
              palette to the touchscreen.
            </p>
            <p>
              I use Azahar for quick checks, then test on my New 3DS XL to see how the builds
              behave on the hardware. The showcase has gameplay clips and progress updates for
              all four ports.
            </p>
          </Prose>
        </Section>

        <Section id="ai-use" title="AI in the workflow">
          <Prose>
            <p>I used AI tools to help with code changes, debugging and documentation during development.</p>
          </Prose>
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
