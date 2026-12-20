# Responsive UI direction

Status: the desktop homepage hierarchy from study 04 was approved. These mobile
and library extensions are new design proposals. Website implementation remains
paused while the UI is being resolved.

Generated with the built-in imagegen tool. Flat mockups communicate composition;
text and controls will be real HTML in the application.

## Outputs and prompt set

- [Mobile homepage](home-mobile.png): edit using the clean mobile landscape and
  approved desktop homepage as references. Preserve the fine pixel landscape,
  midnight-blue wizard, distant castle, mountains and waterfalls. Use the approved
  contemporary sans-serif hierarchy with large navy heading in a calm bright sky,
  readable supporting copy, stacked plain navigation links and discreet weather
  controls. Keep the wizard and castle visible beneath the copy.
- [Desktop library](library-desktop.png): edit using the clean immersive library
  plate and approved homepage. Preserve the room, window, lamps and sleeping owl.
  Use contemporary sans-serif navigation and a solid cool off-white reading area
  with dark sidebar, clear hierarchy and simple search. No parchment, wooden
  interface frames or fantasy typography.
- [Mobile library](library-mobile.png): adapt the desktop library to a narrow
  viewport. Preserve the illustrated upper room and sleeping owl. Replace the
  sidebar with Contents and Search controls, stack article links and keep the
  installation command within the reading width.

## Proposed design foundation

The illustrated world carries the fantasy identity. The interface provides modern,
legible access to the actual toolkit. Use the same contemporary sans-serif family
for navigation, headings and reading; select the production font during the next
design pass. A system sans-serif is a suitable preview fallback. Monospace is for
commands only. Avoid ornamental labels and repeated marketing copy.

| Token | Initial value | Purpose |
| --- | --- | --- |
| Ink | `#091d3c` | Main text and dark controls |
| Reading surface | `#f4f8fc` | Opaque documentation background |
| Link | `#0755cf` | Clearly identifiable documentation actions |
| Inverse text | `#ffffff` | Navigation over dark foliage and library shelves |
| Muted text | `#52627a` | Supporting labels on light backgrounds |

These are implementation starting points, not measured colors extracted from the
generated images. Browser contrast verification will determine final values.

Desktop homepage hierarchy targets roughly 64px headings, 24px supporting copy,
20px actions and 17px attribution at a 1440–1600px viewport. Mobile targets roughly
40px headings, 18px supporting copy/actions and 14px attribution at 390px. Article
body targets 18–20px with comfortable line spacing and no more than 75 characters
per line. Mobile article gutters target 22px; touch controls target at least 44px.

Alignment is consistently left-aligned. The homepage copy sits above the valley;
the library uses a centered reading workspace with surrounding room visible.
On mobile, Contents opens the navigation rather than compressing a desktop sidebar.

## Design review observations

The homepage study keeps both foreground wizard and destination castle visible.
The library now separates fantasy artwork from contemporary controls without
abandoning the immersive room. On mobile, illustrations introduce the setting
while the article uses almost the full reading width.

The generated command line is a visual example. The actual command must remain
one copyable string even when it wraps on mobile. Mockups do not prove contrast,
tap target size, viewport fit, menu behavior or accessibility. Menu, search, focus,
night and weather states still need explicit treatment before application work.

The original desktop homepage in study 04 remains the approved visual anchor.
No additional approval is inferred for the three new compositions.
