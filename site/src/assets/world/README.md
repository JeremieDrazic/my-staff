# Production world assets

These are standalone source assets used by the application, not links into art
explorations. Both images are clean illustrations without baked interface text.

- `landscape-day.png`: the original selected daytime landscape, promoted unchanged.
- `library.png`: the existing clean library room, promoted unchanged.
- `assets.json`: SHA-256 integrity values checked against the source files and the
  emitted production images by `scripts/check-build.mjs`.

The selected illustrations were created during this project's art direction.
Their exploration history remains in `site/art/`; it is not a runtime or build
dependency. Changes to production artwork must update the integrity manifest.

Scene composition belongs in `src/world/`. The Vite production boundary rejects
any module or image loaded from `site/art/` in development or production builds.
