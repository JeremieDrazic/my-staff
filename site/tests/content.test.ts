import assert from 'node:assert/strict';
import { readdir, readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { buildSkills, resolveContentLink, renderMarkdown, type Domain } from '../src/data/content-model.ts';

test('the catalog preserves every source skill and inherits current domain status', async () => {
  const root = new URL('../../domains/', import.meta.url);
  const manifests: Record<string, Domain> = {};
  const sources: Record<string, string> = {};
  for (const directory of await readdir(root, { withFileTypes: true })) {
    if (!directory.isDirectory()) continue;
    const domain = new URL(`${directory.name}/`, root);
    const manifest = JSON.parse(await readFile(new URL('domain.json', domain), 'utf8')) as Domain;
    manifests[directory.name] = manifest;
    for (const skill of await readdir(new URL('skills/', domain), { withFileTypes: true })) {
      if (!skill.isDirectory()) continue;
      const path = `domains/${directory.name}/skills/${skill.name}/SKILL.md`;
      sources[path] = await readFile(new URL(`skills/${skill.name}/SKILL.md`, domain), 'utf8');
    }
  }
  const skills = buildSkills(manifests, sources);
  assert.ok(skills.length > 0);
  assert.equal(skills.length, Object.keys(sources).length);
  assert.equal(new Set(skills.map(skill => skill.url)).size, skills.length);
  for (const skill of skills) {
    assert.equal(skill.raw, sources[skill.sourcePath]);
    assert.equal(skill.status, manifests[skill.domain]!.status);
    assert.ok(skill.description.length > 0);
  }
});

test('repository links resolve to readable pages or the original source', () => {
  assert.equal(resolveContentLink('docs/architecture.md#domains', 'README.md'), '/docs/architecture/#domains');
  assert.equal(resolveContentLink('../README.md', 'docs/privacy.md'), '/docs/getting-started/');
  assert.equal(resolveContentLink('domains/ai-craft/skills/write-a-skill/SKILL.md', 'README.md'), '/skills/ai-craft/write-a-skill/');
  assert.equal(resolveContentLink('SECURITY.md', 'README.md'), 'https://github.com/jeremiedrazic/my-staff/blob/main/SECURITY.md');
  assert.equal(resolveContentLink('#installation', 'README.md'), '#installation');
});

test('rendered content strips executable markup and provides stable heading anchors', () => {
  const html = renderMarkdown('## Install\n\n## Install\n\n<script>alert(1)</script>\n\n<a href="javascript:alert(1)" onclick="alert(2)">Unsafe</a>\n\n[Architecture](docs/architecture.md)', 'README.md');
  assert.ok(html.includes('id="install"'));
  assert.ok(html.includes('id="install-1"'));
  assert.ok(html.includes('href="/docs/architecture/"'));
  assert.doesNotMatch(html, /<script|javascript:|onclick/);
});
