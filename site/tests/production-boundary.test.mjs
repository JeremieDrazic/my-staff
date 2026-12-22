import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { assertProductionModule } from '../scripts/production-boundary.mjs';

test('production rejects exploration assets, including raw imports and file-system URLs', () => {
  const asset = fileURLToPath(new URL('../art/direction/references/example.png', import.meta.url));
  for (const id of [asset, `${asset}?raw`, `/@fs${asset}`]) {
    assert.throws(() => assertProductionModule(id), /cannot load site\/art/);
  }
});

test('production permits its own assets, toolkit content and virtual modules', () => {
  for (const id of [
    fileURLToPath(new URL('../src/assets/world/library.png', import.meta.url)),
    fileURLToPath(new URL('../../docs/architecture.md', import.meta.url)),
    '\0astro:content',
  ]) {
    assert.doesNotThrow(() => assertProductionModule(id));
  }
});

test('Astro builds without explorations and rejects a real exploration image import', () => {
  const repository = fileURLToPath(new URL('../../', import.meta.url));
  const stage = mkdtempSync(path.join(tmpdir(), 'my-staff-production-'));
  const app = path.join(stage, 'site');
  try {
    mkdirSync(app);
    for (const name of ['src', 'scripts', 'public', 'package.json', 'astro.config.mjs', 'tsconfig.json']) {
      cpSync(path.join(repository, 'site', name), path.join(app, name), { recursive: true });
    }
    symlinkSync(path.join(repository, 'site/node_modules'), path.join(app, 'node_modules'), 'dir');
    for (const name of ['docs', 'domains']) {
      symlinkSync(path.join(repository, name), path.join(stage, name), 'dir');
    }
    symlinkSync(path.join(repository, 'README.md'), path.join(stage, 'README.md'));
    const build = () => spawnSync('pnpm', ['--dir', app, 'build'], { encoding: 'utf8', timeout: 60_000 });
    const clean = build();
    assert.equal(clean.status, 0, clean.stdout + clean.stderr);

    mkdirSync(path.join(app, 'art'));
    cpSync(path.join(app, 'src/assets/world/landscape-day.png'), path.join(app, 'art/probe.png'));
    const scene = path.join(app, 'src/world/LandscapeScene.astro');
    writeFileSync(scene, readFileSync(scene, 'utf8').replace('../assets/world/landscape-day.png', '../../art/probe.png'));
    const invalid = build();
    assert.notEqual(invalid.status, 0);
    assert.match(invalid.stdout + invalid.stderr, /Production modules cannot load site\/art/);
  } finally {
    rmSync(stage, { recursive: true, force: true });
  }
});
