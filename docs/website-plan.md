# Website and art direction plan

Status: first Astro implementation running; visual design continues through iterations.

The user has chosen to start the real site and defer further library layout review.
The first iteration keeps the scene inside the viewport, uses the approved reference
images, and implements minimal navigation, a searchable source-derived skill catalog,
skill detail pages, documentation and original Markdown access for agents. Long
reading content scrolls within the page. See the [site README](../site/README.md)
for commands and current limitations. The world remains static; natural weather
transitions and PixiJS animation are later iterations.

## Purpose and ownership

The website presents my-staff and provides practical documentation in English.
Recruiters should understand the project and its author's engineering practice;
the author should find and use the toolkit efficiently; agents should access
structured content and original instructions directly.

Codex owns website design, frontend implementation, art direction, asset production
and scene animation. Claude Code owns repository chores and shared infrastructure.
The agreed website directory is `site/`, with its own package and lockfile.
Root package/workspace changes, CI, shared
validation, repository restructuring and deployment configuration belong to Claude
Code. Website-specific code, styles, assets and tests belong to Codex.

Deployment is not part of this iteration.

## Agreed visual direction

The world is an original high-fantasy setting inspired by the sense of wonder in
The Lord of the Rings, Narnia, Warcraft and Heroes of Might and Magic.
Use the fine, detailed pixel art of the first visual studies. The coarse pixel
experiment and the melancholy second study were rejected.

An elderly wizard personifies my-staff. He wears a midnight-blue robe and carries
a wooden staff. Seen from behind or three-quarter view on a foreground hill, he
looks toward a distant castle on another hill. The castle represents accumulated
knowledge and the destination of the author's journey through what they build.

The daytime landscape retains the first study's welcoming light and green valley,
with the third study's dramatic mountains and waterfalls. Evening and night use
the third study's deep blues, restrained magic and warmly lit castle windows.
The geography and architecture remain consistent through time and weather changes.

The [approved readable intro](../site/art/direction/references/intro-approved.png)
is the canonical homepage composition and interface reference. Reuse this exact
world across subsequent layouts instead of generating new intro landscapes.
The original first daytime illustration remains its artistic origin; the third
nighttime illustration supplies palette references. Mobile framing, continuous
weather and time changes preserve the chosen geography, objects and character.

The wizard also informs a readable small logo and a more expressive mascot.
The author's name and a link to their professional background appear visibly.
Exact biography, links and public contact details remain to be supplied or confirmed.

## Experience and content

The homepage places useful HTML content over a calm area of the landscape:
project name, a concise explanation, and `Explore skills` / `Read the docs` actions.
Navigation leads to Skills, Docs, About and GitHub. Final copy is still open.
Below the opening scene, explain concrete uses, available domains, and the methods
and evidence behind the project. Expose actual readiness states from the repository.

The catalog supports discovery by task and domain. Skill detail pages explain the
trigger, installation and use, and link to source instructions and relevant evidence.
Documentation covers installation, architecture, authoring and practical reference.
About connects the project to the author's work and decisions.

The first homepage UI studies were rejected: the large translucent rounded panel,
button treatment and overall styling felt like a generic web hosting website.
The interface needs a new direction consistent with this personal fantasy world;
its typography, copy and controls are still open.

The next serif and wooden-frame refinement was also rejected as too old-fashioned.
Keep fantasy in the illustrated world and develop a contemporary interface with
sans-serif typography and lightweight controls. The original landscape and
immersive library remain the visual references; antique interface materials do not.
The [contemporary homepage study](../site/art/direction/studies/03-contemporary/README.md)
is a proposal awaiting review.

Documentation takes place in the castle's library. A sleeping owl rests on a perch,
with subtle breathing, feather movement and occasional sleeping adjustments.
The [user-supplied library image](../site/art/direction/references/library-approved.png)
is now the single canonical room composition. Reuse its exact artwork and framing
across library pages rather than regenerating the room. Foreground lamps overlap
the upper paper corners slightly, in front of the reading surface. The shared
scene changes document content and navigation state while preserving this setting.
The source is a flattened screenshot; production layer preparation remains open.
A window reflecting
the outside world is a proposed continuity detail, not yet an approved requirement.

Desktop and mobile share the world, with separately composed scene layouts.
Portrait composition preserves wizard, castle and the connecting valley instead
of cropping away important landmarks. Text and controls retain dedicated readable
space. Documentation prioritizes reading and navigation on small screens.

## Living landscape

| Element | Intended behavior |
| --- | --- |
| Windmill | Continuous rotation, responding gently to wind strength |
| Clouds | Drift with coherent wind direction and changing coverage |
| Dragon | Occasional distant flight; a discovery rather than a constant distraction |
| Stars | Subtle nighttime scintillation and progressive appearance |
| Mist | Slow drifting layers whose density changes with conditions |
| Waterfalls | Continuous flowing animation integrated into the terrain |
| Air particles | Sparse, condition-dependent movement with depth |
| Wizard | Cape, hat tip, beard and sleeves respond to shared wind and gusts |
| Library owl | Quiet sleeping animation compatible with sustained reading |

Fabric has weight and delayed response. Rain makes it appear darker and heavier.
Snow can settle on the hat and shoulders. Motion remains understated around text.

## Time and weather

The location is always fictional. Local visitor time and weather drive the world,
with manual exploration controls and a return-to-local mode. Location acquisition
is unresolved; prefer a privacy-conscious approximate or manually selected location.
Manual mode and a usable default scene work without location access or a weather API.

Weather changes the existing scene through continuous environmental state and
sequenced events. A swap or crossfade between complete weather images does not
fulfill the intended experience.

The proposed state includes cloud coverage, wind vector and gusts, precipitation
type and intensity, visibility, humidity, temperature, surface wetness, snow cover
and time of day. Shared state drives scene elements consistently. Separate the
weather provider adapter from this simulation and from rendering.

A sunny-to-rainy transition brings in clouds, softens shadows, increases wind,
starts scattered droplets, then builds rainfall and wet surfaces. Clearing reverses
the processes at different rates; damp ground and mist can persist after rain stops.
Changing a target midway continues from the current state without resetting it.
An initial exploration transition target is 20–40 seconds, subject to visual tuning.

Snowfall uses depth layers and wind-driven trajectories. Accumulation develops on
terrain, roofs, branches, rocks and clothing through authored masks or overlays.
Snow remains after precipitation stops and melts gradually as conditions warm,
leaving wetness. Elevation allows snow on mountains while rain falls in the valley.
Waterfalls keep flowing; ice on their edges is a later enhancement for sustained cold.
Coverage is stylized and bounded rather than a physically complete simulation.

Day-to-night progression changes lighting and shadows, sky colors, window lights
and stars. Weather and time remain independent: overcast daytime retains daytime
identity. Exploration accelerates transitions while preserving their causal order.

## Agreed architecture

- Astro and TypeScript generate static HTML pages from existing Markdown and JSON.
- PixiJS renders the exterior and library as client-side scene components, initially
  using WebGL. HTML owns content, navigation, controls and search interactions.
- Build-time adapters derive catalog data, pages, search data and source links from
  the repository. Site metadata stays separate from spec-pure skill frontmatter.
- Original Markdown and a generated machine-readable catalog support agent access.
- Local storage holds optional presentation preferences and exploration settings.
- A weather adapter accesses an external provider. A small cached server function
  is an option if credentials or provider terms require it; provider selection is open.
- Static hosting is sufficient for the rest of the site; no application database is planned.

Start with a fixed scene poster, then load the animated scene progressively.
Provide reduced-motion and static modes, pause hidden or offscreen scenes, cap
rendering resolution and adapt effects to mobile capacity. Prefer lightweight local
effects over expensive full-screen filters. Performance budgets follow prototype
measurements on a representative mobile device, before asset production scales up.

## Agreed directory structure

Keep the existing root CLI, domains, documentation and shared schemas in place.
The website starts as one package, with this structure introduced as features land:

```text
site/
  package.json
  astro.config.ts
  tsconfig.json
  src/
    pages/
      index.astro
      about.astro
      skills/
      docs/
    layouts/
    components/          # HTML navigation, search, cards and controls
    styles/
    content/             # Website presentation and author content
    data/                # Build-time adapters for root domains/ and docs/
    world/
      runtime/           # PixiJS initialization, loading and lifecycle
      environment/       # Shared time, wind and weather state
      scenes/
        landscape/
        library/
      actors/            # Wizard, dragon and owl
      effects/           # Rain, snow, mist and particles
      weather/           # Weather provider adapter and exploration mode
  public/
    art/                 # Optimized browser assets
  art/
    direction/           # Palette, compositions and visual guide
    sources/             # Editable originals and separated layers
  tests/
```

`world/environment/` owns the shared environmental state; actors and effects
respond to it. `world/weather/` supplies target conditions from the provider or
manual exploration. Both scenes can use the environment without depending on
each other's implementation.

Root `domains/` and `docs/` remain canonical. Build-time adapters transform these
sources instead of maintaining authored copies. Website-specific presentation
copy lives in `site/src/content/`. Art sources are separate from published exports;
storage for large editable files will be chosen if their size warrants it.

Claude Code prepares pnpm workspace integration for the existing root package and
`site/`, shared commands and CI. Codex owns the website package and its contents.

## Asset production

First establish a canonical landscape composition and consistent geography.
Prepare clean background plates behind moving objects and export independent
layers for sky, mountains, castle, terrain, water, vegetation and foreground.
Create sprites or animation frames for the wizard, mill, dragon and owl, plus
weather effects and authored wetness/snow masks. Fine pixel detail remains legible
through controlled scaling and consistent pixel density.

The generated studies are visual references, not animation-ready production assets.
Selected final assets will live in the website directory with a provenance record.
Mobile layout is considered during layer production rather than after flattening.

## Delivery sequence

| Stage | Deliverable and review focus |
| --- | --- |
| 1. Design foundation | Desktop/mobile homepage composition, library treatment, typography, palette, wizard silhouette and navigation; settle the remaining interior choice |
| 2. Technical scene prototype | One animated landscape slice in the website shell: wind-driven fabric, waterfall, clouds and a progressive weather change; measure mobile cost |
| 3. Functional website | Static homepage, catalog, documentation, About and source access using real repository content; add search and scene fallback |
| 4. Production world | Canonical layered assets, exterior and library, responsive compositions, wizard and owl animation, logo variants |
| 5. Environment system | Day/night, rain, wind, mist, snow accumulation and melt; local weather adapter and manual exploration |
| 6. Finish and handoff | Distant dragon, particles and polish; accessibility, performance and real-use review; integration with Claude Code's repository work |

Snow and art production are substantial workstreams. The prototype establishes
whether layered masks and sprite animation meet the intended quality before all
weather combinations are produced. Each stage leaves a usable artifact to inspect.

## Verification planned with implementation

Automatable requirements will become executable checks as their features land:
source-to-page consistency, valid internal links, readiness display, source exports,
weather state continuity, bounded accumulation and melt, and scene lifecycle cleanup.
Scene-state checks use controllable time and seeded randomness where useful.
Browser checks cover navigation without canvas, keyboard use, mobile layout,
reduced motion, weather failure and switching targets during a transition.

Art review covers landscape continuity, pixel density, text legibility, motion
coherence and whether weather appears to develop within one world. Record actual
mobile loading and animation measurements rather than asserting performance.
Run the repository's `pnpm check` for integration, alongside website-specific checks.

## Next step

The user found the first index change too subtle and the background blurry.
The [current comparison](../site/art/direction/review/layout-comparison.md) introduces
a chapter layout across two columns, removes the sidebar and offers Before/Chapters
at the same scale. The browser now uses the existing higher-resolution original
of the same chosen library artwork; the uploaded reference remains untouched.
Modal backdrop blur is removed and paired captures are lossless PNGs. This is a
new proposal awaiting review, not a confirmed final direction.

The user clarified that a grimoire structure should remain contemporary and restrained,
without a kitschy 1990s game interface. A new
[HTML catalog pilot](../site/art/direction/review/index-design.md) explores an editorial
index: subject navigation in the margin, task-oriented entries and inline controls.
It reuses the exact library reference, including source-derived foreground lamp
masks. This is a new proposal, not approval of a final visual system.

The user accepted the review's interactions but rejected the Marcellus typography
trial; the previous sans-serif title styling is restored. The overall UI still
feels too similar to a hosting website. The next design pass should address the
component structure and visual language: a restrained grimoire index, lighter
controls and contextual navigation, using the accepted colors and magical rules.
These are proposed directions, not an approved replacement design. The canonical
image files remain unchanged. History is recorded in the
[review notes](../site/art/direction/review/README.md).

An [interactive interface review](../site/art/direction/review/README.md) now covers
menus, mobile contents, live source-derived skill search, combined filters and empty
results, skill previews, local/exploration weather controls and night text contrast.
It uses the exact canonical reference files and is independently runnable before
Astro scaffolding. Five targeted Node tests cover the source and serving contracts;
desktop and narrow mobile states have been inspected in the browser. Real weather,
natural environmental animation and final portrait scene composition remain open.

Both exterior and library compositions are now fixed to their
[canonical reference images](../site/art/direction/references/README.md).
Further UI and responsive work reuses those sources; environmental changes act on
the same scene rather than introducing regenerated replacement backgrounds.

The [catalog and skill-detail studies](../site/art/direction/studies/08-skills/README.md)
now cover desktop and mobile, grounded in the seven current skills and the actual
`delegate-a-task` procedure. They are proposals awaiting review. Counts reflect
skills within ready/draft domains. Remaining design work covers navigation/search
states, the clean grimoire documentation mobile variant and environmental contrast.

The user accepted the restrained grimoire direction with decorative side binding
removed. Preserve the ivory page, navy ink, muted blue colors, fine separators and
small magical starburst accents, with contemporary sans-serif typography.
The grimoire study established the page style; the later
[user-supplied composition](../site/art/direction/references/README.md) is the
current library reference, including the foreground lamp overlap. Reuse this
source across desktop and mobile instead of regenerating the room.
Earlier white-card and dark-reading treatments are superseded explorations.

Earlier, the user prioritized finishing UI design before application implementation;
the latest decision above supersedes that sequence.
The [desktop readability refinement](../site/art/direction/studies/04-readability/README.md)
was approved: larger type, clearer hierarchy and a calm sky behind the content.
The [mobile homepage and modern library extensions](../site/art/direction/studies/05-responsive-ui/README.md)
are now available as proposals, together with a proposed color and type foundation.
These studies remain references for later interface iterations.

The first [desktop/mobile homepage and two library studies](../site/art/direction/studies/01-compositions/README.md)
are historical explorations. Subsequent user-approved references take precedence:
the original landscape with the readable contemporary homepage, and the supplied
library composition with the restrained grimoire page and overlapping lamps.
Shared workspace integration remains with Claude Code; the application runs
independently inside the agreed site directory.
