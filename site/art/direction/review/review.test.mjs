import test from 'node:test';
import assert from 'node:assert/strict';
import { once } from 'node:events';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { readCatalog } from './catalog.mjs';
import { describeWeather, filterSkills, isNight } from './model.mjs';
import { createReviewServer } from './server.mjs';
import { getIndexResults, groupIndexResults } from './catalog-pilot.mjs';

test('editorial index searches its visible task titles and preserves readiness filters', async () => {
  const skills = await readCatalog();
  const componentStatus = skills.find(skill => skill.name === 'adopt-component-rules').status;
  const otherStatus = componentStatus === 'ready' ? 'draft' : 'ready';
  const results = getIndexResults(skills, { query: 'make component', domain: 'all', status: componentStatus });
  assert.ok(results.some(skill => skill.name === 'adopt-component-rules'));
  assert.deepEqual(getIndexResults(skills, { query: 'make component', domain: 'frontend', status: otherStatus }), []);
  assert.equal(getIndexResults(skills, { query: '', domain: 'all', status: 'all' })[0].name, 'delegate-a-task');
  const groups = groupIndexResults(skills);
  assert.deepEqual(groups.flatMap(group => group.entries).map(skill => skill.name).sort(), skills.map(skill => skill.name).sort());
  assert.ok(groups.every(group => group.entries.every(skill => skill.domain === group.domain && skill.status === group.status)));
});

test('approved reference fingerprints stay unchanged', async () => {
  const assets = JSON.parse(await readFile(new URL('../references/assets.json', import.meta.url)));
  for (const [filename, metadata] of Object.entries(assets)) {
    const bytes = await readFile(new URL(`../references/${filename}`, import.meta.url));
    assert.equal(createHash('sha256').update(bytes).digest('hex'), metadata.sha256, filename);
  }
});

test('catalog derives readiness and installation from the actual source domain', async () => {
  const skills = await readCatalog();
  assert.ok(skills.length > 0);
  for (const skill of skills) {
    const manifest = JSON.parse(await readFile(new URL(`../../../../domains/${skill.domain}/domain.json`, import.meta.url)));
    assert.equal(skill.status, manifest.status);
    assert.ok(skill.command.endsWith(`--skill ${skill.name}`));
    assert.ok(skill.description.length > 0);
  }
});

test('query terms, domain and readiness narrow results together', async () => {
  const skills = await readCatalog();
  const frontendStatus = skills.find(skill => skill.domain === 'frontend').status;
  const otherStatus = frontendStatus === 'ready' ? 'draft' : 'ready';
  const matching = filterSkills(skills, { query: '  REACT component ', domain: 'frontend', status: frontendStatus });
  assert.ok(matching.length > 0);
  assert.ok(matching.every(skill => skill.domain === 'frontend' && skill.status === frontendStatus));
  assert.deepEqual(filterSkills(skills, { query: 'react', domain: 'frontend', status: otherStatus }), []);
  assert.deepEqual(filterSkills(skills, { query: 'no-such-task-59718' }), []);
  assert.equal(filterSkills(skills).length, skills.length);
  assert.equal(filterSkills(skills, { query: 'delegate' })[0].name, 'delegate-a-task');
});

test('exploration labels include midnight and reject unsupported conditions', () => {
  assert.equal(describeWeather('snow', 0), 'Snow at 00:00');
  assert.equal(describeWeather('mist', 23), 'Mist at 23:00');
  assert.throws(() => describeWeather('unknown', 12), RangeError);
  assert.throws(() => describeWeather('rain', 24), RangeError);
  assert.equal(isNight(0), true);
  assert.equal(isNight(12), false);
});

test('review serves canonical image bytes and keeps the repository outside static access', async t => {
  const server = createReviewServer();
  server.listen(0, '127.0.0.1');
  await once(server, 'listening');
  t.after(() => new Promise(resolve => server.close(resolve)));
  const origin = `http://127.0.0.1:${server.address().port}`;
  const page = await fetch(origin);
  assert.equal(page.status, 200);
  assert.match(await page.text(), /Interface review/);
  for (const image of ['intro-approved.png', 'library-approved.png', 'library-render.png']) {
    const response = await fetch(`${origin}/references/${image}`);
    assert.equal(response.status, 200);
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), await readFile(new URL(`../references/${image}`, import.meta.url)));
  }
  const api = await fetch(`${origin}/api/skills`);
  assert.equal((await api.json()).length, (await readCatalog()).length);
  const escape = await fetch(`${origin}/%2e%2e%2f%2e%2e%2f%2e%2e%2fpackage.json`);
  assert.equal(escape.status, 403);
});
