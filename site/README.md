# my-staff website

An English presentation and documentation site built with Astro. This is the first
working iteration; the library layout and visual hierarchy remain open for review.

## Run locally

Requires Node 22.23.4 or newer and pnpm.

```bash
pnpm --dir site install
pnpm --dir site dev
```

Open <http://127.0.0.1:4321/>. Astro 7 manages the development server in the
background; stop it with `pnpm --dir site exec astro dev stop`.

```bash
pnpm --dir site verify
pnpm --dir site preview
```

`verify` checks types, content conversion, the production build, internal links,
original Markdown exports and preservation of both reference image files.
`preview` serves the static production build from `dist/`.

## Content and structure

- `src/pages/`: homepage, skill catalog and detail pages, documentation, about,
  original Markdown endpoints and `/catalog.json` for agents.
- `src/data/`: imports domain manifests and Markdown directly from the repository
  at build time. Domain status and skill counts are never copied into page code.
- `src/layouts/` and `src/styles/`: shared navigation, reading surface and responsive
  styles. The scene fills the viewport; long library content scrolls inside the page.
- `src/world/`: current reference-image compositor. It preserves the approved
  illustrations, masks their baked interface and repositions the exterior for mobile.
- `art/direction/`: approved references and earlier studies. The review prototype
  is historical and has its own server; do not run it alongside Astro on port 4321.
- `tests/` and `scripts/check-build.mjs`: site-only verification.

Source Markdown is rendered at build time with unsafe markup removed. Known
documentation and skill links resolve to website routes; other relative references
lead to the corresponding GitHub source. Markdown exports preserve the full original
skill, including frontmatter.

## First iteration limits

The world is static and uses the existing reference images unchanged. SVG masks
hide the interface already present in those reference pictures; these are temporary
compositing measures, not final separated animation assets. Some masking seams and
image softness remain. No live weather, location permission or PixiJS animation is
implemented yet. The daylight label describes the displayed scene.

The application has its own package and lockfile. Root workspace integration, CI
and deployment remain with the repository maintainer; these files do not change
the toolkit's installation channels.
