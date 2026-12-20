# Skill discovery and detail

Status: four new proposals using the accepted clean grimoire direction. They have
not yet been reviewed by the user. Implementation remains paused while UI design
is being completed.

| Page | Desktop | Mobile |
| --- | --- | --- |
| Catalog | [Catalog desktop](catalog-desktop.png) | [Catalog mobile](catalog-mobile.png) |
| Skill detail | [Skill desktop](skill-desktop.png) | [Skill mobile](skill-mobile.png) |

Generated with the built-in imagegen tool using the clean grimoire study as the
desktop reference. Mobile versions use their corresponding desktop outputs.
The [exact prompt set](prompts.md) includes a targeted correction to the catalog's
readiness filter labels. The corrected image is the final desktop catalog output.

## Content grounding

Content was checked against the repository before generation. The catalog has
seven skills: three in ready domain `craft`, three in draft domain `frontend`,
and one in draft domain `ai-craft`. Readiness belongs to the domain. The filter
counts represent skills matching that domain status, not numbers of domains.

| Domain | Domain status | Skills |
| --- | --- | --- |
| craft | ready | delegate-a-task, builder-contract, reviewer-contract |
| frontend | draft | adopt-component-rules, build-react-component, review-react-component |
| ai-craft | draft | write-a-skill |

The detail example is based on the actual
[delegate-a-task skill](../../../../../domains/craft/skills/delegate-a-task/SKILL.md).
Its orientation copy summarizes the trigger, the question-list versus executable
brief outcome, related builder/reviewer contracts and its `delegation-brief`
checklist. Full instructions and source links preserve access to the actual skill.
Summaries are website presentation copy, not replacement procedures.

The installation command is the existing repository Skills CLI command scoped to
`delegate-a-task`. Continuation backslashes make visual multiline commands valid.
Actual implementation will keep a canonical copyable command independent of layout.
Other platform tabs still need their own real content and interaction design.

## Proposed experience

The catalog opens from the homepage's Explore skills action. A text query, domain
selection and readiness filter narrow the same result list. Selecting a result
opens its detail page. Each row exposes the skill name, task summary, domain and
domain status without requiring the visitor to open it first.

Desktop uses domain navigation beside the list. Mobile uses a domain selector
above stacked rows so names and descriptions retain their own space. Results
scroll normally; the image shows only a portion of the complete mobile list.

The detail page leads with purpose and trigger, then installation and expected
output. Adjacent skills clarify when to build, delegate or review. Desktop exposes
neighboring skills in a sidebar; mobile replaces it with All skills and Contents.
The intended full-instructions action opens the source-derived procedure in the
site; View source opens the repository. Route implementation has not started.

## Visual review

After reviewing these studies, the user supplied a specific catalog screenshot
as the [canonical library composition](../../references/library-approved.png).
The lamps overlapping the paper corners are intentional. Future library pages
reuse that image and framing; the independently generated detail/mobile rooms in
this study are not approved alternate backgrounds.

The four designs retain smooth ivory reading surfaces, navy text, muted blue rules
and magical chapter accents. The room remains visible, including the sleeping owl.
No binding, metal rings, parchment aging or ornamental interface frames return.

These are flat generated mockups. They do not prove responsive viewport behavior,
contrast, focus, touch targets or accessible interaction. Production typesetting
may adjust row density and spacing while preserving this visual hierarchy.
Catalog empty results, query clearing, combined filters, mobile contents and search
states are still to be designed and then checked during implementation.

## Next design work

Complete menu/search/empty states, the clean grimoire documentation mobile variant,
and homepage contrast at night and under weather changes. Use this same visual
foundation rather than restarting the landscape or library art direction.
