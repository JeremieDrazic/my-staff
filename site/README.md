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
original Markdown exports and production asset integrity. A Vite guard rejects
modules loaded from `site/art/` during development and production builds.
`preview` serves the static production build from `dist/`.

## Content and structure

- `src/pages/`: homepage, skill catalog and detail pages, documentation, about,
  original Markdown endpoints and `/catalog.json` for agents.
- `src/data/`: imports domain manifests and Markdown directly from the repository
  at build time. Domain status and skill counts are never copied into page code.
- `src/layouts/` and `src/styles/`: shared navigation, reading surface and responsive
  styles. The scene fills the viewport; long library content scrolls inside the page.
  Alegreya Sans titles and Source Sans 3 text are self-hosted through Fontsource;
  the site does not request fonts from a third-party service.
- `src/assets/world/`: standalone production images and their integrity manifest.
- `src/world/`: separate landscape and library scene components. Each imports only
  production assets. The library uses a clean room image with no baked interface;
  its lamp foreground and the reading page are separate rendering layers.
- `art/direction/`: approved references and earlier studies. The review prototype
  is historical and has its own server; do not run it alongside Astro on port 4321.
- `tests/` and `scripts/check-build.mjs`: site-only verification.

Source Markdown is rendered at build time with unsafe markup removed. Known
documentation and skill links resolve to website routes; other relative references
lead to the corresponding GitHub source. Markdown exports preserve the full original
skill, including frontmatter.

The catalog uses short editorial summaries for scanning; detail pages retain the
complete source instructions. Domain filters combine with multi-term search.
Press `/` outside an editable field to focus the catalog search.

## First iteration limits

The world is static. The original clean daytime landscape and clean library room
have been promoted to standalone production assets without modifying their pixels.
The application and its verification scripts do not depend on exploration folders.
Both scenes use transparent navigation. The exterior's portrait composition still
uses two framings of the same image; separated animation layers remain future work.
No live weather, location permission or PixiJS animation is
implemented yet. The daylight label describes the displayed scene.

The application has its own package and lockfile. Root workspace integration, CI
and deployment remain with the repository maintainer; these files do not change
the toolkit's installation channels.
