import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs'
import { join, dirname, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseFrontmatter } from './frontmatter.mjs'

/** The six keys claude.ai accepts. A skill using only these travels everywhere unchanged. */
export const SPEC_KEYS = ['name', 'description', 'license', 'compatibility', 'metadata', 'allowed-tools']

/** Accepted by Claude Code, refused by a claude.ai upload. Allowed, but they cost portability. */
export const CLAUDE_CODE_KEYS = [
  'user-invocable', 'disable-model-invocation', 'argument-hint', 'arguments', 'when_to_use',
  'model', 'effort', 'context', 'agent', 'background', 'hooks', 'paths', 'shell', 'disallowed-tools',
]

export const FAMILY_ORDER = ['meta', 'engineering', 'product-and-people', 'life']

export const FAMILY_LABELS = {
  meta: 'Meta',
  engineering: 'Engineering',
  'product-and-people': 'Product & people',
  life: 'Life',
}

export function repoRoot() {
  let dir = dirname(fileURLToPath(import.meta.url))
  while (dir !== dirname(dir)) {
    const manifest = join(dir, 'package.json')
    if (existsSync(manifest)) {
      const { name } = JSON.parse(readFileSync(manifest, 'utf8'))
      if (name === 'my-staff') return dir
    }
    dir = dirname(dir)
  }
  throw new Error('Could not find the my-staff repository root.')
}

const directories = (dir) =>
  existsSync(dir)
    ? readdirSync(dir, { withFileTypes: true })
        .filter((entry) => entry.isDirectory() && !entry.name.startsWith('.'))
        .map((entry) => entry.name)
        .sort()
    : []

const markdownFiles = (dir) =>
  existsSync(dir)
    ? readdirSync(dir)
        .filter((name) => name.endsWith('.md'))
        .sort()
    : []

/**
 * A role's shape is read from its tools list, never from its prose.
 * Edit or Write means it builds; Bash without them means it reads and reports;
 * neither means it only advises.
 */
export function shapeFromTools(tools) {
  const list = Array.isArray(tools)
    ? tools
    : String(tools ?? '')
        .split(',')
        .map((tool) => tool.trim())
        .filter(Boolean)
  const names = list.map((tool) => tool.replace(/\(.*$/, '').trim())
  if (names.some((tool) => tool === 'Edit' || tool === 'Write' || tool === 'NotebookEdit')) return 'builder'
  if (names.some((tool) => tool === 'Bash')) return 'reviewer'
  return 'advisor'
}

function loadMarkdown(root, file) {
  const raw = readFileSync(file, 'utf8')
  return { raw, relPath: relative(root, file).split(sep).join('/'), ...parseFrontmatter(raw) }
}

function loadSkill(root, domainDir, name) {
  const dir = join(domainDir, 'skills', name)
  const skillFile = join(dir, 'SKILL.md')
  const skill = {
    name,
    dir,
    file: skillFile,
    exists: existsSync(skillFile),
    evals: markdownFiles(join(dir, 'evals')),
    references: existsSync(join(dir, 'references')) ? readdirSync(join(dir, 'references')).sort() : [],
  }
  if (skill.exists) Object.assign(skill, loadMarkdown(root, skillFile))
  return skill
}

function loadChecklist(root, domainDir, name) {
  const dir = join(domainDir, 'checklists', name)
  const sections = markdownFiles(dir)
  return {
    name,
    dir,
    sections,
    index: sections.includes('00-index.md') ? loadMarkdown(root, join(dir, '00-index.md')) : null,
  }
}

function loadDomain(root, name) {
  const dir = join(root, 'domains', name)
  const manifestFile = join(dir, 'domain.json')
  const domain = {
    name,
    dir,
    manifestFile,
    hasManifest: existsSync(manifestFile),
    manifest: null,
    manifestError: null,
    skills: directories(join(dir, 'skills')).map((skill) => loadSkill(root, dir, skill)),
    checklists: directories(join(dir, 'checklists')).map((checklist) => loadChecklist(root, dir, checklist)),
    agents: markdownFiles(join(dir, 'agents')).map((file) => {
      const loaded = loadMarkdown(root, join(dir, 'agents', file))
      return { file, name: file.replace(/\.md$/, ''), ...loaded, shape: shapeFromTools(loaded.data?.tools) }
    }),
    hasFieldNotes: existsSync(join(dir, 'field-notes.md')),
  }
  if (domain.hasManifest) {
    try {
      domain.manifest = JSON.parse(readFileSync(manifestFile, 'utf8'))
    } catch (error) {
      domain.manifestError = error.message
    }
  }
  return domain
}

/**
 * Skills installed somewhere other than this repository — `~/.claude/skills/`,
 * `.agents/skills/`, a target project — have no domain around them. They are loaded
 * as a synthetic domain so every skill-level rule applies unchanged, with the
 * checklists it declares read from the copies `staff sync` put in its `references/`.
 *
 * Law one is only mechanical where the validator can reach; this is how it reaches.
 */
export function loadInstalled(paths) {
  const roots = paths.flatMap((path) => {
    const resolved = resolve(path)
    if (existsSync(join(resolved, 'SKILL.md'))) return [resolved]
    return directories(resolved)
      .map((name) => join(resolved, name))
      .filter((dir) => existsSync(join(dir, 'SKILL.md')))
  })

  const skills = roots.map((dir) => {
    const name = dir.split(sep).pop()
    const file = join(dir, 'SKILL.md')
    const skill = {
      name,
      dir,
      file,
      exists: true,
      evals: markdownFiles(join(dir, 'evals')),
      references: existsSync(join(dir, 'references')) ? readdirSync(join(dir, 'references')).sort() : [],
      ...loadMarkdown(dir, file),
    }
    skill.relPath = `${name}/SKILL.md`
    return skill
  })

  // A declared checklist is satisfied by the copy that travelled with the skill.
  const checklists = [
    ...new Set(skills.flatMap((skill) => skill.data?.metadata?.checklists ?? [])),
  ]
    .filter((name) => skills.some((skill) => skill.references.includes(`${name}.md`)))
    .map((name) => ({ name, dir: '', sections: [], index: null }))

  return {
    root: '',
    installed: true,
    domains: [{ name: 'installed', skills, checklists, agents: [], hasFieldNotes: true, hasManifest: false }],
  }
}

export function loadRepo(root = repoRoot()) {
  const domains = directories(join(root, 'domains')).map((name) => loadDomain(root, name))
  return { root, domains }
}

export function allSkills(repo) {
  return repo.domains.flatMap((domain) => domain.skills.map((skill) => ({ domain, skill })))
}

export function isDirectory(path) {
  return existsSync(path) && statSync(path).isDirectory()
}

/**
 * Features that work in Claude Code and silently do nothing anywhere else. One copy:
 * `staff validate` reports them and `staff build` refuses to ship them, and the two
 * disagreeing about the same line was how this list stopped being two lists.
 */
export const CLAUDE_CODE_BODY = [
  { pattern: /!`[^`]+`/, what: 'command injection (!`…`)' },
  { pattern: /\$\{CLAUDE_PLUGIN_ROOT\}/, what: '${CLAUDE_PLUGIN_ROOT}' },
  { pattern: /\$\{CLAUDE_PROJECT_DIR\}/, what: '${CLAUDE_PROJECT_DIR}' },
]

/**
 * A line that names a platform feature in order to warn about it is documenting it,
 * not using it — the same waiver the safety checks honour, in the same words. A skill
 * whose job is to spot these has to be able to spell them.
 */
const DOCUMENTED = /\b(?:staff-allow|never-run|example-only)\b/

/** The body with every documented line removed, which is what a feature check reads. */
export function undocumentedBody(body) {
  return body
    .split('\n')
    .filter((line) => !DOCUMENTED.test(line))
    .join('\n')
}
