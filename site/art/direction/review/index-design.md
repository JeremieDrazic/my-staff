# Restrained grimoire index

Status: a new browser proposal, not yet approved. The user agreed that the grimoire
could structure the interface and explicitly excluded a kitschy 1990s game look.

The user subsequently found this change too subtle and the background blurry.
The [chapter comparison](layout-comparison.md) supersedes this as the current
proposal; this sidebar version remains available through the Before control.

The current pilot is available at [Library](http://127.0.0.1:4321/?scene=library).
It uses the original sans-serif family and the accepted ivory, navy and muted blue
palette. The book reference comes through hierarchy, a subject margin, fine rules
and an unobtrusive magical accent. Source artwork supplies the fantasy setting.

## The design change

The catalog is now an actual HTML reading page on the fixed library image rather
than a screenshot or another large modal. Subject navigation sits in the margin.
Search and readiness fit into one quiet line, without a stack of outlined fields.
Entries lead with a human-readable task, followed by source-derived description,
domain and skill identifier. Readiness is still the source domain's status.

Human task labels are presentation metadata for the seven existing skills. They
are searchable along with source names and descriptions. The source remains
canonical; this does not rewrite skill frontmatter or procedures. Selecting an
entry opens the existing skill preview. Escape returns focus to the entry.

The reading page covers the baked-in interface inside the chosen reference. Two
foreground masks reuse that same PNG to retain the lamp details over its corners.
The original file is neither modified nor regenerated. The masks are review-stage
compositing, not a finished production sprite extraction.

The mobile layout replaces the subject margin with an inline selector and lets
entries scroll with the page. It reuses the same artwork with a shaded header.
Final portrait art framing and animation layers remain separate production work.

## Validation

Browser checks observed seven entries, task-title search, readiness combinations
producing empty results, filter reset and three entries for React components.
On mobile at 390px, the page width remained 390px and the reading page's client and
scroll widths both measured 366px. Opening an entry and pressing Escape restored
focus to the same entry. The final browser log had no warnings or errors.

A sixth Node test checks that visible task labels are searchable while readiness
filters remain valid. Existing tests continue to check canonical image hashes,
source metadata and the review server.

- [Desktop capture](screenshots/index-editorial-desktop.jpg)
- [Mobile capture](screenshots/index-editorial-mobile.jpg)
