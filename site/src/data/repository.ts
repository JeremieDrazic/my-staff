import { buildSkills, documentDefinitions, github, renderMarkdown, type Domain } from './content-model';

const manifests = import.meta.glob<Domain>('../../../domains/*/domain.json', { eager: true, import: 'default' });
const sources = import.meta.glob<string>('../../../domains/*/skills/*/SKILL.md', { eager: true, query: '?raw', import: 'default' });
const documents = import.meta.glob<string>(['../../../README.md', '../../../docs/*.md'], { eager: true, query: '?raw', import: 'default' });

export const skills = buildSkills(manifests, sources);
export const docs = documentDefinitions.map(entry => {
  const raw = documents[`../../../${entry.path}`];
  if (raw === undefined) throw new Error(`Missing document: ${entry.path}`);
  const body = raw.replace(/^# .+\r?\n/, '');
  return { ...entry, url: `/docs/${entry.slug}/`, sourceUrl: `${github}/blob/main/${entry.path}`, html: renderMarkdown(body, entry.path) };
});
