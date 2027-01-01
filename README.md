# tsvetanski.com

[tsvetanski.com](https://www.tsvetanski.com) is my portfolio for simulation, XR, gameplay
systems and creative work. The site uses the Next.js App Router, React, TypeScript and
Tailwind CSS. Vercel hosts the production build.

The code is public so you can see how the site is built. The writing, artwork, videos and
documents under `public/` and `art-source/` are © Georgi Tsvetanski unless a page says
otherwise; please don't reuse them without asking.

## Getting started

```bash
npm install
cp .env.example .env.local   # optional: YOUTUBE_API_KEY for live video view counts
npm run dev                  # http://localhost:3000
```

Before pushing, `npm run lint` and `npm run build` must both pass.

## Project layout

| Path | What's there |
|---|---|
| `src/content/` | Project registry, category labels and articles from the USG Student Blog |
| `src/app/` | Routes: homepage, `projects` (the full list) and `projects/<slug>` case studies, `about`, `creative`, `animation`, `writing`, `cpse`, sitemap and share image |
| `src/components/` | Site shell (`site/`), case-study kit (`case-study/`), shared UI (`ui/`), lightboxes, command palette, degree graph |
| `public/images/` | Freely accessible images, including case-study images in `public/images/projects/<slug>/` |
| `showcase-media/` | Git-ignored web copies of embedded video, posters and selected stills, served by `/media/[asset]` |
| `art-source/` | Full-resolution artwork; `scripts/build-creative-art.py` builds the `/creative` gallery from it |
| `scripts/` | Art and card-image pipelines, portrait cutout, agent-skill installer, UI snapshot and sweep scripts |
| `.agents/skills/` | Pinned agent skills for UX, interaction design and IA work |

## Embedded media

The videos and stills behind `/media/[asset]` stay out of this repo. They live in a private
Vercel Blob store, and `scripts/fetch-showcase-media.mjs` copies them into the git-ignored
`showcase-media/` folder before each build. Without access to the store the site still builds,
but those videos and stills won't load.

To add a file, upload it, give it a short ID in `src/app/media/files.json` and reference
`/media/<id>` from the page:

```bash
npx vercel blob put showcase-media/<file> --access private --pathname showcase-media/<file>
```

Keep these files out of `public/` and bypass the Next image optimizer for these URLs. The route
supports video seeking and rejects ordinary direct visits and off-site embeds.

Anyone who can view media can still record or save it. Keep private material and unapproved
originals in `output/`, which Git and Vercel ignore. Only use approved web copies on the site.

## Working with AI coding agents

This repo is set up for Codex and Claude Code. **[AGENTS.md](AGENTS.md) holds the rules**:
design and content rules, which skill to use for which task, how to add a case study, and the
screenshot verification step. `CLAUDE.md` imports it.

After cloning, install the skills once:

```bash
bash scripts/install-agent-skills.sh
```

This puts the pinned skills in `.agents/skills/` (read by Codex) and mirrors them into
`.claude/skills/` (read by Claude Code; git-ignored). Start a new agent session afterwards. The
set focuses on UX, interaction design and information architecture for desktop and mobile
browsers, plus `web-interaction-review`, written for this site. See
[.agents/skills/README.md](.agents/skills/README.md) for what each skill does and why others
were left out.

## Security

- `next.config.ts` sets the security headers for every page.
- `scripts/check-public-files.mjs` blocks image metadata, secrets and hidden characters on every
  pull request.
- `scripts/security-watch.mjs` checks the live site, DNS and lookalike domains every morning. A
  failed run makes GitHub email the owner.
- To report a problem, see [security.txt](public/.well-known/security.txt).

## Verifying UI changes

```bash
npm run build
npx next start -p 3000 -H 127.0.0.1
node scripts/ui-snapshots/capture.mjs   # key pages at 1440/768/375 px, light and dark
node scripts/ui-snapshots/verify.mjs
node scripts/ui-snapshots/sweep.mjs     # every route: no sideways scroll, one main, one h1
node scripts/check-showcase-media.mjs   # direct visits, duplicate public files and byte ranges
```

Screenshots land in `tmp/graph-shots/` (git-ignored). The capture script drives a local
Brave, Chrome or Edge install; set `GRAPH_BROWSER_PATH` to use a different Chromium browser.
