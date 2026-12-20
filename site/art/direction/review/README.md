# Interactive interface review

A dependency-light design review of the remaining interface states, using the
exact approved intro and library images. This is a review artifact before Astro
implementation, not a production application or finished scene renderer.

The latest [chapter layout and sharpness correction](layout-comparison.md) opens
at [Library](http://127.0.0.1:4321/?scene=library). Before/Chapters compares the
previous sidebar layout with a two-column chapter layout on the same artwork.
Both are actual HTML catalogs using live repository content. The previous
[editorial index](index-design.md) remains accessible through Before.

## Run

From the repository root, with the existing root dependencies installed:

```bash
node site/art/direction/review/server.mjs
```

Open [the interface review](http://127.0.0.1:4321). The server binds to loopback only.
It serves this art-direction directory and reads skill metadata from the canonical
repository files. No package installation, root scripts, CI or workspace changes
are needed for this review. Stop the process with Ctrl+C when finished.

## Available states

- Intro and library references, unchanged, with interactive areas over the image.
- Main menu and mobile documentation contents, using the clean ivory page, navy
  typography, blue separators and small magical chapter accent.
- Live search across actual skill names, descriptions, domain keywords and domains.
  Domain and readiness filters combine with the query; name matches rank first.
  Clear/reset actions, empty results and load-failure states are included.
- Skill preview with canonical description, installation command and source link.
  Back to results preserves the query. Copy reports success or a manual fallback.
- Local and exploration weather controls: five conditions, time selection, a target
  summary, Apply scene and Return to local conditions.
- Night text-contrast study using the same intro source, shading and real HTML.

Native modal dialogs support Escape and focus containment. Closing a panel restores
focus to the opening control. Search also opens with Cmd/Ctrl+K. Reduced motion is
respected. The controls adapt to narrow viewports without replacing the artwork.

## Typography and interaction refinement

The user accepted the interactions and requested more restrained hover/focus
styling and a slightly epic, fantastical title face. The Marcellus trial was
subsequently rejected; the previous sans-serif title typography is restored.
Font files and captures remain as historical studies and are no longer loaded.
The user still finds the overall interface too similar to a hosting website.
Further work should address the component structure rather than another font swap.
The source images remain unchanged, including their baked-in type.

[finishes.css](finishes.css) holds this refinement separately from the prototype
layout. Hover uses muted blue ink, a soft tint, fine separators and restrained
directional movement. Menu links reveal a small light-blue diamond. Keyboard focus
keeps a contrasting 2px indicator, with a quiet halo; the search field integrates
the indicator into its border. High-contrast mode uses the system focus color,
and reduced motion removes transitions.

The title font was observed loaded in Chrome. Keyboard Tab moved from the search
field to the Domain filter with the new 2px focus indicator; Escape still returned
focus to the opening control. Hover states were inspected on result rows and the
primary weather button. At 390px the weather panel had equal client and scroll
widths of 350px, with a page width of 390px. No console errors or warnings were
reported during this refinement review.

## Scope and limitations

The references are flattened mockups with baked interface text. Their original bytes
are preserved. Overlay panels are HTML; this review does not yet separate all text
from artwork. Night mode uses shading and a soft mask over baked copy to study light
text contrast; the mobile backdrop is a framed desktop reference, not a finished
portrait scene. This is not the final day/night lighting or environmental animation.

Weather selection records a target and changes the lighting study. Rain, snowfall,
snow accumulation, wind, wetness and natural transitions are not simulated here.
Local time comes from the device. No location is requested, and local weather is
explicitly unavailable until a provider is integrated. Documentation links open
the existing GitHub sources rather than unimplemented website routes.

The accepted scene, paper and lamp overlap are not regenerated. Production will
prepare reusable scene layers and an independent HTML reading surface. The root
repository configuration remains under Claude Code's ownership.

## Verification

```bash
node --test site/art/direction/review/review.test.mjs
pnpm check
```

The review tests cover canonical image fingerprints, source-derived readiness,
combined search filters and relevance, weather labels and served reference bytes.
The HTTP test opens an ephemeral loopback port, so it needs local networking access.
Fingerprints are recorded in [the reference manifest](../references/assets.json).

Browser verification used the actual Chrome page at its desktop size, 390×844 and
320×812. Observed: search and combined empty results, skill preview, Escape focus
return, menus/contents, snow at 22:00 and local/explore controls. At 390px the page
width remained 390px; at 320px it remained 320px and the weather panel's client and
scroll widths matched. The browser reported no console warnings or errors during
the final desktop review. These are targeted checks, not a full accessibility audit.

## Captures

- [Current chapter layout, PNG](screenshots/layout-chapters.png)
- [Previous layout at the same scale, PNG](screenshots/layout-before.png)
- [Current mobile chapter layout, PNG](screenshots/layout-chapters-mobile.png)

Earlier compressed captures and index proposal:

- [Current index proposal, desktop](screenshots/index-editorial-desktop.jpg)
- [Current index proposal, mobile](screenshots/index-editorial-mobile.jpg)

Earlier interaction and type studies:

- [Refined title, search focus and row hover](screenshots/refined-focus-hover-desktop.jpg)
- [Refined intro title in the night study](screenshots/refined-title-desktop.jpg)
- [Refined weather controls on mobile](screenshots/refined-weather-mobile.jpg)
- [Refined primary button hover](screenshots/refined-weather-desktop.jpg)

Earlier captures, before the typography and interaction refinement:

- [Desktop search](screenshots/search-desktop.jpg)
- [Mobile search](screenshots/search-mobile.jpg)
- [Mobile menu](screenshots/menu-mobile.jpg)
- [Mobile contents](screenshots/contents-mobile.jpg)
- [Mobile weather](screenshots/weather-mobile.jpg)
- [Desktop night contrast](screenshots/night-desktop.jpg)

Captures are actual browser screenshots, not generated designs. The live review
can be used to adjust spacing and interaction states before the website is built.
