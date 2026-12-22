# Iteration 03 — production asset boundary

The exterior and clean library images are now standalone production files in
`src/assets/world/`, with an integrity manifest. `LandscapeScene.astro` and
`LibraryScene.astro` import only those files. `World.astro` selects the scene.

The library has no baked interface or masking rectangle. Its HTML reading page
is aligned with the two illustrated lamps; the foreground uses the same production
image, with matching scene coordinates. The mobile page fills the available reading
area without document overflow.

The Vite production boundary refuses modules from `site/art/` in development and
builds. Site verification checks source asset hashes and emitted image bytes.
A production build also passed in an isolated copy without any `site/art/` folder.

- [Desktop capture](screenshots/desktop.png)
- [Mobile capture](screenshots/mobile.png)

Scenes remain static. The exterior portrait composition still uses two framings of
the same image; this is not yet a set of independently animated scene layers.
