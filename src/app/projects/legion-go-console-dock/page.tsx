import { CardGrid, CaseStudyHeader, CaseStudyShell, Figure, Section, Split } from '@/components/case-study/case-study';
import { CaseStudyBody, CaseStudyFooter } from '@/components/case-study/case-study-layout';
import LightboxImage from '@/components/lightbox-image';
import { projectMetadata } from '@/content/project-helpers';

const slug = 'legion-go-console-dock' as const;

export const metadata = projectMetadata(
  slug,
  'I designed and sliced a Lenovo Legion Go dock in Blender and OrcaSlicer. Cooling and NFC game launching still need hardware tests.'
);

const glance = [
  { label: 'My role', value: 'Solo hardware design: requirements, Blender CAD, print preparation and wiring plan' },
  { label: 'Built with', value: 'Blender, OrcaSlicer, Creality K1 Max, PN532 NFC reader, Zaparoo' },
  { label: 'Size', value: '270 × 188 × 34 mm chassis with a removable 266 × 184 mm service lid' },
  { label: 'Status', value: 'Parts checked in the slicer. Printing, wiring and hardware tests are next.' },
] as const;

const systems = [
  {
    title: 'Fan and gasket',
    body: 'I aligned a 181 × 46 mm opening with the handheld’s intake. The design puts a 70 mm fan below it and a replaceable foam gasket around the air path. I still need to measure temperatures.',
  },
  {
    title: 'NFC game cards',
    body: 'The plan is to put NFC stickers on microSD adapters. A PN532 reader would pass the tag to Zaparoo to launch a Steam game. I left a thin wall between the card and reader to test the range.',
  },
  {
    title: 'Cable routing',
    body: 'Separate channels route the USB-C charging cable and HDMI cable out the back.',
  },
  {
    title: 'Removable lid',
    body: 'The lid lifts off to expose the fan bay and a separate holder for the NFC reader.',
  },
];

const process = [
  {
    title: 'Measure before modeling',
    body: 'I documented every bought part (fan, NFC reader, tags, adapters, storage cases) with its specs and what it means for the design, and marked every dimension in the scene as verified or assumed.',
  },
  {
    title: 'Rear vent revisions',
    body: 'Each risky change got a named milestone file first. That made it cheap to try fixes to the rear vents and HDMI frame, compare them, and roll back the ones that made things worse.',
  },
  {
    title: 'Why I rejected a remesh',
    body: 'Parts were checked for watertight geometry and wall thickness, then sliced for the K1 Max at 0.2 mm with slim tree supports. A voxel-remesh shortcut that looked fine but failed validation was rejected and labeled “do not print”.',
  },
];

export default function LegionGoConsoleDockPage() {
  return (
    <CaseStudyShell>
      <CaseStudyHeader
        slug={slug}
        lede={<p>I designed a 3D-printable Legion Go dock with space for a cooling fan, rear cable channels and an NFC reader.</p>}
        hero={
          <LightboxImage
            src="/images/projects/legion-go-console-dock/dock-exploded-render.jpg"
            alt="Exploded render of the dock: the removable service lid above the chassis, with the NFC reader holder in purple"
            width={1600}
            height={1000}
            priority
            className="h-auto w-full"
            roundedClassName="rounded-none"
          />
        }
        heroCaption="Print-ready parts: the service lid lifted off the chassis, with the NFC reader holder in purple."
        glance={glance}
      />

      <CaseStudyBody>
        <Section id="systems" title="Inside the design">
          <CardGrid items={systems} columns={2} />
        </Section>

        <Section id="process" title="Checking the parts before printing">
          <Split
            media={
              <Figure caption="The chassis with the lid off: fan bay, cable channels and reader pocket.">
                <LightboxImage
                  src="/images/projects/legion-go-console-dock/dock-chassis-render.jpg"
                  alt="Dock chassis with the lid removed, showing the fan bay, cable channels and NFC reader pocket"
                  width={1600}
                  height={1000}
                  className="h-auto w-full"
                  roundedClassName="rounded-none"
                />
              </Figure>
            }
          >
            <CardGrid items={process} columns={1} />
          </Split>
        </Section>
      </CaseStudyBody>

      <CaseStudyFooter slug={slug} />
    </CaseStudyShell>
  );
}
