# Chapter layout and sharper artwork

Status: new proposal after the user found the previous change imperceptible and
the image blurry. No approval of this layout is inferred.

Open [the comparison](http://127.0.0.1:4321/?scene=library). The review toolbar offers
Before and Chapters. Both use the same live catalog, viewport, paper and artwork;
switching changes the reading structure without a page reload.

## Visible structural change

Chapters removes the subject sidebar. The page uses its full reading width and
groups entries into subject chapters across two columns. Domain readiness appears
once in each chapter heading. Search, subject and readiness controls occupy one
line above the chapters. On mobile the chapters stack in one reading column.
The original sans-serif type, ivory surface and subtle blue rules remain.

The current repository has grown during the design work. Counts and readiness
are still derived from its live files, not pinned to the original seven-skill
snapshot. The rule-to-lint entry now has a task-oriented presentation title too.
Tests derive expected readiness from source so a domain graduating from draft to
ready does not invalidate the search contract.

## Sharpness correction

The supplied library screenshot is 1222×780. The existing original of that same
chosen illustration is 1586×992, already saved in study 08. The review now renders
an unchanged copy of that original as `references/library-render.png`.
The uploaded reference is preserved byte for byte. Neither image was regenerated.

The library stage is capped at the original's 1586px width. Pixel rendering keeps
the small clusters distinct. Modal backdrops retain dimming but no longer blur
the artwork. Final captures use browser PNG screenshots rather than JPEG.
The bitmap still contains baked-in navigation text; full production separation
of artwork and interface remains pending.

## Observed verification

In Chrome, the render file had a natural width of 1586px and displayed at 1470px,
with no filter in daytime mode. The two desktop PNGs are both 2940×2330 captures
at the same browser scale. After spacing refinement, the eight current entries
fit the desktop reading area: client and scroll heights both measured 454px.

Before/Chapters switches preserved catalog data and filters. Subject and readiness
filtering and reset worked; opening an entry and pressing Escape restored focus.
At a 390px mobile viewport, page width stayed 390px and the reading page's client
and scroll widths both measured 366px. Browser logs had no warnings or errors.

The source/domain status changed during development as repository work progressed;
final paired desktop captures were taken from one catalog snapshot for a fair
layout comparison.

- [Before, PNG](screenshots/layout-before.png)
- [Chapters, PNG](screenshots/layout-chapters.png)
- [Mobile chapters, PNG](screenshots/layout-chapters-mobile.png)
