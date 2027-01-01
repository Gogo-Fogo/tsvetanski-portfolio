// The screenshots capture.mjs takes and verify.mjs checks. One list so they can't drift.
//
// `scroll: "bottom"` captures the end of the page (footer, related projects, fixed controls).

const VIEWPORTS = {
  desktop: { width: 1440, height: 1000 },
  tablet: { width: 768, height: 1024 },
  mobile: { width: 375, height: 812 },
  narrow: { width: 320, height: 568 },
};

const PAGES = [
  { name: "the-signal", path: "/projects/the-signal", viewports: ["desktop", "tablet", "mobile"] },
  { name: "home", path: "/", viewports: ["desktop", "tablet", "mobile", "narrow"] },
  { name: "projects", path: "/projects", viewports: ["desktop", "tablet", "mobile"] },
  { name: "ports", path: "/projects?q=porting", viewports: ["mobile"] },
  { name: "about", path: "/about", viewports: ["desktop", "mobile"] },
  { name: "creative", path: "/creative", viewports: ["desktop", "mobile"] },
  { name: "animation", path: "/animation", viewports: ["desktop", "tablet", "mobile"] },
  { name: "cpse", path: "/cpse", viewports: ["desktop", "mobile"] },
  { name: "writing", path: "/writing", viewports: ["desktop", "tablet", "mobile"] },
  { name: "writing-testudo", path: "/writing/testudo-joins-usg", viewports: ["desktop", "tablet", "mobile"] },
  { name: "writing-eclipse", path: "/writing/the-hidden-danger-of-taking-photos-during-a-solar-eclipse", viewports: ["desktop", "tablet", "mobile"] },
  { name: "cranky", path: "/projects/cranky-game-jam", viewports: ["desktop", "mobile"] },
  { name: "mumosa", path: "/projects/mumosa-crisis-response-vr", viewports: ["desktop", "mobile"] },
  { name: "bg3", path: "/projects/bg3-toolkit-modding", viewports: ["desktop", "mobile"] },
  { name: "tur", path: "/projects/tur-workout-tracker", viewports: ["mobile"] },
  { name: "shinobi", path: "/projects/shinobi-story", viewports: ["desktop", "mobile"] },
  { name: "shinobi-story-2", path: "/projects/shinobi-story-2", viewports: ["desktop", "tablet", "mobile"] },
  { name: "neighbours", path: "/projects/neighbours-from-hell-vr", viewports: ["desktop", "tablet", "mobile"] },
  { name: "patapon", path: "/projects/patapon-vr-the-first-beat", viewports: ["desktop", "tablet", "mobile"] },
  { name: "prince", path: "/projects/prince-of-persia-warrior-within-mod", viewports: ["desktop", "mobile"] },
  { name: "protocol-failsafe", path: "/projects/protocol-failsafe", viewports: ["desktop", "tablet", "mobile"] },
  { name: "comfyui-production-pipeline", path: "/projects/comfyui-production-pipeline", viewports: ["desktop", "tablet", "mobile"] },
  { name: "shonen-showdown", path: "/projects/shonen-showdown", viewports: ["desktop", "tablet", "mobile"] },
  { name: "guilty-as-arrr", path: "/projects/guilty-as-arrr", viewports: ["desktop", "tablet", "mobile"] },
];

const END_OF_PAGE = [
  { name: "home", path: "/", viewports: ["mobile"] },
  { name: "mumosa", path: "/projects/mumosa-crisis-response-vr", viewports: ["desktop", "mobile"] },
];

const TESTUDO = [
  { name: "animation", path: "/animation", viewports: ["desktop", "tablet", "mobile"] },
  { name: "cpse", path: "/cpse", viewports: ["desktop", "mobile"] },
];

export const SHOTS = [];

for (const theme of ["dark", "light"]) {
  SHOTS.push({
    file: `contact-mobile-${theme}.png`, path: "/projects/ami-research-companion",
    theme, ...VIEWPORTS.mobile, contact: true,
  });
  for (const page of PAGES) {
    for (const viewport of page.viewports) {
      SHOTS.push({ file: `${page.name}-${viewport}-${theme}.png`, path: page.path, theme, ...VIEWPORTS[viewport] });
    }
  }
  for (const page of END_OF_PAGE) {
    for (const viewport of page.viewports) {
      SHOTS.push({
        file: `${page.name}-${viewport}-${theme}-end.png`,
        path: page.path,
        theme,
        scroll: "bottom",
        ...VIEWPORTS[viewport],
      });
    }
  }
  for (const page of TESTUDO) {
    for (const viewport of page.viewports) {
      SHOTS.push({
        file: `${page.name}-${viewport}-${theme}-testudo.png`,
        path: page.path,
        theme,
        scroll: "testudo",
        ...VIEWPORTS[viewport],
      });
    }
  }
}

/** `node capture.mjs home mumosa` captures only shots whose file name contains a filter. */
export function selectShots(filters) {
  return filters.length ? SHOTS.filter((shot) => filters.some((filter) => shot.file.includes(filter))) : SHOTS;
}
