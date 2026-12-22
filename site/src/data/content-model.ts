import { posix } from 'node:path';
import { parse } from 'yaml';
import { marked } from 'marked';
import sanitizeHtml from 'sanitize-html';

export const github = 'https://github.com/jeremiedrazic/my-staff';

export interface Domain {
  name: string;
  summary: string;
  status: string;
  keywords: string[];
}

export interface Skill {
  name: string;
  title: string;
  description: string;
  summary: string;
  domain: string;
  status: string;
  keywords: string[];
  body: string;
  raw: string;
  sourcePath: string;
  sourceUrl: string;
  url: string;
  command: string;
}

const titles: Record<string, string> = {
  'delegate-a-task': 'Delegate a task',
  'builder-contract': 'Own a build',
  'reviewer-contract': 'Review with a contract',
  'rule-to-lint': 'Make a finding executable',
  'adopt-component-rules': 'Make component rules executable',
  'build-react-component': 'Build a React component',
  'review-react-component': 'Review a React component',
  'write-a-skill': 'Write an agent skill',
};

const summaries: Record<string, string> = {
  'delegate-a-task': 'Turn a request into a brief an agent can act on.',
  'builder-contract': 'Define ownership, completion and the report owed with a build.',
  'reviewer-contract': 'Give every review a clear scope, severity and verdict.',
  'rule-to-lint': 'Turn a recurring finding into a check that catches it.',
  'adopt-component-rules': 'Make your component conventions executable.',
  'build-react-component': 'Build a component with its stories, docs and anatomy.',
  'review-react-component': 'Review the API, accessibility and behavior of a component.',
  'write-a-skill': 'Turn a repeatable task into an agent skill.',
  'port-a-skill': 'Adapt a skill to work across agent platforms.',
  'review-a-skill': 'Check whether a skill triggers, travels and proves its worth.',
  'write-an-agent': 'Define a role through its task, tools and responsibilities.',
};

export const documentDefinitions = [
  { slug: 'getting-started', title: 'Getting started', path: 'README.md', summary: 'Install my-staff and choose your first skill.' },
  { slug: 'architecture', title: 'Architecture', path: 'docs/architecture.md', summary: 'Understand the source, the channels and the build.' },
  { slug: 'platforms', title: 'Platform compatibility', path: 'docs/platform-matrix.md', summary: 'See how the toolkit works across agents.' },
  { slug: 'authoring', title: 'Write a skill', path: 'docs/authoring-a-skill.md', summary: 'Turn a repeatable task into a skill.' },
  { slug: 'privacy', title: 'Privacy', path: 'docs/privacy.md', summary: 'Methods belong in the toolkit. Personal data does not.' },
] as const;

export function buildSkills(manifests: Record<string, Domain>, sources: Record<string, string>): Skill[] {
  const domains = new Map(Object.values(manifests).map(domain => [domain.name, domain]));
  const skills = Object.entries(sources).map(([path, raw]) => {
    const match = path.match(/domains\/([^/]+)\/skills\/([^/]+)\/SKILL\.md$/);
    const frontmatter = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
    if (!match || !frontmatter) throw new Error(`Invalid skill source: ${path}`);
    const [, domainName, directory] = match;
    const domain = domains.get(domainName!);
    if (!domain) throw new Error(`Missing domain: ${domainName}`);
    const metadata = parse(frontmatter[1]!) as { name: string; description: string };
    if (metadata.name !== directory) throw new Error(`Skill name does not match its directory: ${path}`);
    const sourcePath = `domains/${domain.name}/skills/${metadata.name}/SKILL.md`;
    return {
      name: metadata.name,
      title: titles[metadata.name] ?? metadata.name.replaceAll('-', ' ').replace(/^./, letter => letter.toUpperCase()),
      description: metadata.description,
      summary: summaries[metadata.name] ?? metadata.description.split(/\.\s/)[0] + '.',
      domain: domain.name,
      status: domain.status,
      keywords: domain.keywords ?? [],
      body: raw.slice(frontmatter[0].length),
      raw,
      sourcePath,
      sourceUrl: `${github}/blob/main/${sourcePath}`,
      url: `/skills/${domain.name}/${metadata.name}/`,
      command: `npx skills add jeremiedrazic/my-staff --skill ${metadata.name}`,
    };
  });
  return skills.sort((a, b) => a.domain.localeCompare(b.domain) || a.title.localeCompare(b.title));
}

export function resolveContentLink(href: string, sourcePath: string): string {
  if (!href || href.startsWith('#') || /^(https?:|mailto:)/i.test(href)) return href;
  if (/^[a-z][a-z\d+.-]*:/i.test(href) || href.startsWith('//')) return '';
  const [file = '', fragment] = href.split('#', 2);
  const path = posix.normalize(posix.join(posix.dirname(sourcePath), file));
  const suffix = fragment ? `#${fragment}` : '';
  const document = documentDefinitions.find(entry => entry.path === path);
  if (document) return `/docs/${document.slug}/${suffix}`;
  const skill = path.match(/^domains\/([^/]+)\/skills\/([^/]+)\/SKILL\.md$/);
  if (skill) return `/skills/${skill[1]}/${skill[2]}/${suffix}`;
  if (path.startsWith('../') || path.startsWith('/')) return github;
  return `${github}/blob/main/${path.split('/').map(encodeURIComponent).join('/')}${suffix}`;
}

export function renderMarkdown(markdown: string, sourcePath: string): string {
  const parsed = marked.parse(markdown, { async: false });
  const html = sanitizeHtml(parsed, {
    allowedTags: sanitizeHtml.defaults.allowedTags,
    allowedAttributes: { a: ['href', 'title'], code: ['class'], pre: ['class'], th: ['align'], td: ['align'] },
    allowedSchemes: ['https', 'http', 'mailto'],
    transformTags: {
      a: (tagName, attributes) => ({
        tagName,
        attribs: { ...attributes, href: resolveContentLink(attributes.href ?? '', sourcePath) },
      }),
    },
  });
  const headings = new Map<string, number>();
  return html.replace(/<h([1-6])>([\s\S]*?)<\/h\1>/g, (_, level: string, content: string) => {
    const base = content.replace(/<[^>]*>/g, '').replace(/&amp;/g, '').toLowerCase().replace(/[^a-z\d\s-]/g, '').trim().replace(/\s+/g, '-') || 'section';
    const count = headings.get(base) ?? 0;
    headings.set(base, count + 1);
    const id = count ? `${base}-${count}` : base;
    return `<h${level} id="${id}">${content}</h${level}>`;
  }).replace(/<a\b[^>]*>\s*<\/a>/g, '');
}
