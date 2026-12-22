import { test } from 'node:test'
import assert from 'node:assert/strict'
import { join } from 'node:path'
import { loadRepo } from '../src/model.mjs'
import { validateRepo } from '../src/validate.mjs'
import { makeFixture, domainManifest, skillFile, codes } from './helpers.mjs'

const findingsFor = (files) => validateRepo(loadRepo(makeFixture(files)))
const errors = (files) => codes(findingsFor(files).filter((finding) => finding.level === 'error'))
const warnings = (files) => codes(findingsFor(files).filter((finding) => finding.level === 'warn'))

test('a well-formed domain produces no error', () => {
  assert.deepEqual(
    errors({
      'domains/craft/domain.json': domainManifest('craft'),
      'domains/craft/skills/do-a-thing/SKILL.md': skillFile('do-a-thing'),
      'domains/craft/skills/do-a-thing/evals/case.md': '# Eval\n',
    }),
    [],
  )
})

test('a skill name that differs from its directory is refused', () => {
  assert.ok(
    errors({
      'domains/craft/domain.json': domainManifest('craft'),
      'domains/craft/skills/do-a-thing/SKILL.md': skillFile('something-else'),
    }).includes('skill/name-mismatch'),
  )
})

test('a domain name that differs from its directory is refused', () => {
  assert.ok(
    errors({ 'domains/craft/domain.json': domainManifest('other-name') }).includes('domain/name-mismatch'),
  )
})

test('a Claude Code key without a compatibility declaration is refused', () => {
  assert.ok(
    errors({
      'domains/craft/domain.json': domainManifest('craft'),
      'domains/craft/skills/do-a-thing/SKILL.md': skillFile('do-a-thing', { extra: 'user-invocable: true\n' }),
    }).includes('skill/undeclared-extras'),
  )
})

test('declaring claude-code compatibility makes the same key acceptable', () => {
  assert.deepEqual(
    errors({
      'domains/craft/domain.json': domainManifest('craft'),
      'domains/craft/skills/do-a-thing/SKILL.md': skillFile('do-a-thing', {
        extra: 'user-invocable: true\ncompatibility: [claude-code]\n',
      }),
      'domains/craft/skills/do-a-thing/evals/case.md': '# Eval\n',
    }),
    [],
  )
})

test('a body feature that only works in Claude Code must be declared', () => {
  assert.ok(
    errors({
      'domains/craft/domain.json': domainManifest('craft'),
      'domains/craft/skills/do-a-thing/SKILL.md': skillFile('do-a-thing', {
        body: 'Run ${CLAUDE_PLUGIN_ROOT}/scripts/check.mjs first.\n',
      }),
    }).includes('skill/undeclared-body-feature'),
  )
})

test('a skill over the token budget is refused', () => {
  assert.ok(
    errors({
      'domains/craft/domain.json': domainManifest('craft'),
      'domains/craft/skills/do-a-thing/SKILL.md': skillFile('do-a-thing', { body: 'word '.repeat(5000) }),
    }).includes('skill/over-budget'),
  )
})

test('declaring a checklist the domain does not have is refused', () => {
  assert.ok(
    errors({
      'domains/craft/domain.json': domainManifest('craft'),
      'domains/craft/skills/do-a-thing/SKILL.md': skillFile('do-a-thing', {
        extra: 'metadata:\n  checklists:\n    - nowhere\n',
      }),
    }).includes('skill/unknown-checklist'),
  )
})

test('a ready domain needs three skills and an eval case each', () => {
  const found = errors({
    'domains/craft/domain.json': domainManifest('craft', { status: 'ready' }),
    'domains/craft/skills/do-a-thing/SKILL.md': skillFile('do-a-thing'),
  })
  assert.ok(found.includes('domain/not-ready'))
  assert.ok(found.includes('domain/eval-missing'))
})

test('a reviewer that does not load the reviewer contract is refused', () => {
  const found = errors({
    'domains/backend/domain.json': domainManifest('backend'),
    'domains/backend/agents/api-reviewer.md':
      '---\nname: api-reviewer\ndescription: Reviews API contracts on a branch, and says when it should run so it is dispatched correctly.\ntools: Read, Grep, Bash\n---\n\nYou review APIs.\n',
  })
  assert.ok(found.includes('agent/no-contract'))
})

test('a reviewer that loads the contract is accepted', () => {
  const found = errors({
    'domains/backend/domain.json': domainManifest('backend'),
    'domains/backend/agents/api-reviewer.md':
      '---\nname: api-reviewer\ndescription: Reviews API contracts on a branch, and says when it should run so it is dispatched correctly.\ntools: Read, Grep, Bash\n---\n\nLoad the `craft:reviewer-contract` skill first.\n',
  })
  assert.deepEqual(found, [])
})

test('a description that describes itself is a warning, not an error', () => {
  const found = warnings({
    'domains/craft/domain.json': domainManifest('craft'),
    'domains/craft/skills/do-a-thing/SKILL.md': skillFile('do-a-thing', {
      description: 'This skill helps you do the thing when you want the thing done, use when needed.',
    }),
    'domains/craft/skills/do-a-thing/evals/case.md': '# Eval\n',
  })
  assert.ok(found.includes('skill/description-preamble'))
})

test('a dead link in a skill body is refused, but a path inside code is not a link', () => {
  const dead = errors({
    'domains/craft/domain.json': domainManifest('craft'),
    'domains/craft/skills/do-a-thing/SKILL.md': skillFile('do-a-thing', { body: 'See [detail](references/gone.md).\n' }),
  })
  assert.ok(dead.includes('skill/dead-link'))

  const inCode = errors({
    'domains/craft/domain.json': domainManifest('craft'),
    'domains/craft/skills/do-a-thing/SKILL.md': skillFile('do-a-thing', {
      body: 'Link them as `[detail](references/gone.md)` once they exist.\n',
    }),
    'domains/craft/skills/do-a-thing/evals/case.md': '# Eval\n',
  })
  assert.deepEqual(inCode, [])
})

test('a checklist without an index is refused, and every section must be linked', () => {
  const found = errors({
    'domains/craft/domain.json': domainManifest('craft'),
    'domains/craft/checklists/orphan/01-section.md': '# Section\n',
  })
  assert.ok(found.includes('checklist/no-index'))

  const unlisted = errors({
    'domains/craft/domain.json': domainManifest('craft'),
    'domains/craft/checklists/list/00-index.md': '# List\n\n- [01-a.md](01-a.md)\n',
    'domains/craft/checklists/list/01-a.md': '# A\n',
    'domains/craft/checklists/list/02-b.md': '# B\n',
  })
  assert.ok(unlisted.includes('checklist/section-not-listed'))
})

/**
 * A checklist travels into every skill that declares it and is read whole, so
 * the remedy for an oversized one is a second checklist, not more sections.
 */
test('a checklist too large to be loaded whole is refused', () => {
  const files = {
    'domains/craft/domain.json': domainManifest('craft'),
    'domains/craft/checklists/huge/00-index.md': '# Huge\n\n- [01-a.md](01-a.md)\n',
    'domains/craft/checklists/huge/01-a.md': `# A\n\n${'criterion '.repeat(3000)}\n`,
  }
  assert.ok(errors(files).includes('checklist/over-budget'))
  assert.ok(!warnings(files).includes('checklist/large'), 'the error replaces the warning')
})

/** A checklist nothing declares is never loaded, so nothing it says applies. */
test('a checklist no skill declares is reported', () => {
  const found = warnings({
    'domains/craft/domain.json': domainManifest('craft'),
    'domains/craft/checklists/lonely/00-index.md': '# Lonely\n\n- [01-a.md](01-a.md)\n',
    'domains/craft/checklists/lonely/01-a.md': '# A\n\nCriterion.\n',
    'domains/craft/skills/do-a-thing/SKILL.md': skillFile('do-a-thing'),
  })
  assert.ok(found.includes('checklist/undeclared'))
})

/** `staff sync` copies a declared checklist in, but a copy no step links is a file nobody opens. */
test('a declared checklist the body never links is refused', () => {
  const files = {
    'domains/craft/domain.json': domainManifest('craft'),
    'domains/craft/checklists/review/00-index.md': '# Review\n\n- [01-a.md](01-a.md)\n',
    'domains/craft/checklists/review/01-a.md': '# A\n\nCriterion.\n',
    'domains/craft/skills/do-a-thing/SKILL.md': skillFile('do-a-thing', {
      extra: 'metadata:\n  checklists:\n    - review\n',
    }),
  }
  assert.ok(errors(files).includes('skill/unlinked-checklist'))

  const linked = {
    ...files,
    'domains/craft/skills/do-a-thing/SKILL.md': skillFile('do-a-thing', {
      extra: 'metadata:\n  checklists:\n    - review\n',
      body: 'Run [review](references/review.md) before finishing.\n',
    }),
  }
  assert.ok(!errors(linked).includes('skill/unlinked-checklist'))
})

/** Reuse happens by skill name, so a name resolving to nothing sends a reader nowhere. */
test('a cross-domain reference that resolves to nothing is reported', () => {
  const found = warnings({
    'domains/craft/domain.json': domainManifest('craft'),
    'domains/craft/skills/do-a-thing/SKILL.md': skillFile('do-a-thing', {
      body: 'Load the `stack:house-stack` skill first. Report findings as `path:line`.\n',
    }),
  })
  assert.ok(found.includes('skill/dangling-reference'), 'the missing skill is reported')
  assert.equal(found.filter((code) => code === 'skill/dangling-reference').length, 1, '`path:line` is a location, not a reference')
})

/** A skill whose job is to spot a platform feature has to be able to spell it. */
test('a platform feature named behind a waiver is documented, not used', () => {
  const used = {
    'domains/craft/domain.json': domainManifest('craft'),
    'domains/craft/skills/do-a-thing/SKILL.md': skillFile('do-a-thing', {
      body: 'Read the template at ${CLAUDE_PLUGIN_ROOT}/references/x.md.\n',
    }),
  }
  assert.ok(errors(used).includes('skill/undeclared-body-feature'))

  const documented = {
    ...used,
    'domains/craft/skills/do-a-thing/SKILL.md': skillFile('do-a-thing', {
      body: 'The variable ${CLAUDE_PLUGIN_ROOT} does nothing elsewhere <!-- example-only -->.\n',
    }),
  }
  assert.ok(!errors(documented).includes('skill/undeclared-body-feature'))
})

/**
 * Law one is only mechanical where the validator can reach, and until now it reached
 * only this repository's own `domains/`. A skill installed in a target project was
 * governed by prose.
 */
test('a skill installed outside the repository is checked where it lives', async () => {
  const { loadInstalled } = await import('../src/model.mjs')
  const root = makeFixture({
    'installed/good-skill/SKILL.md': skillFile('good-skill'),
    'installed/good-skill/evals/case.md': '# Eval\n',
    'installed/broken-skill/SKILL.md': skillFile('something-else', {
      extra: 'user-invocable: true\n',
    }),
  })

  const findings = validateRepo(loadInstalled([join(root, 'installed')]))
  const codes = codes_(findings.filter((f) => f.level === 'error'))
  assert.ok(codes.includes('skill/name-mismatch'), 'the misnamed one is caught')
  assert.ok(codes.includes('skill/undeclared-extras'), 'the upload-breaking key is caught')
  assert.ok(
    findings.every((f) => !f.code.startsWith('domain/')),
    'domain-level rules do not apply to an installed tree',
  )
  assert.ok(findings.some((f) => f.file.startsWith('broken-skill/')), 'the path is the skill, not a domain')

  function codes_(list) {
    return list.map((f) => f.code)
  }
})
