import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readdir, readFile, stat } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('../dist/', import.meta.url));
async function files(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  return (await Promise.all(entries.map(entry => entry.isDirectory() ? files(path.join(directory, entry.name)) : path.join(directory, entry.name)))).flat();
}
const output = await files(root);
const exists = async file => stat(file).then(() => true, () => false);
let links = 0;
for (const file of output.filter(file => file.endsWith('.html'))) {
  const html = await readFile(file, 'utf8');
  for (const [, href] of html.matchAll(/href="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    if (href.startsWith('//')) continue;
    const target = decodeURIComponent(href.split('?')[0]);
    const resolved = path.join(root, target);
    assert.ok(await exists(resolved) || await exists(path.join(resolved, 'index.html')), `Broken link ${href} in ${path.relative(root, file)}`);
    links++;
  }
}
const catalog = JSON.parse(await readFile(path.join(root, 'catalog.json'), 'utf8'));
for (const skill of catalog) {
  assert.ok(await exists(path.join(root, skill.url, 'index.html')), `Missing skill page: ${skill.name}`);
  const raw = await readFile(path.join(root, skill.markdown), 'utf8');
  const source = await readFile(new URL(`../../domains/${skill.domain}/skills/${skill.name}/SKILL.md`, import.meta.url), 'utf8');
  assert.equal(raw, source, `Markdown changed for ${skill.name}`);
}
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const imageHashes = await Promise.all(output.filter(file => file.endsWith('.png')).map(async file => hash(await readFile(file))));
const assets = JSON.parse(await readFile(new URL('../src/assets/world/assets.json', import.meta.url), 'utf8'));
for (const [filename, { sha256 }] of Object.entries(assets)) {
  const actual = hash(await readFile(new URL(`../src/assets/world/${filename}`, import.meta.url)));
  assert.equal(actual, sha256, `Production asset changed: ${filename}`);
  assert.ok(imageHashes.includes(actual), `Production asset omitted from build: ${filename}`);
}
console.log(`Verified ${catalog.length} skill pages, original Markdown, ${links} internal links and production assets.`);
