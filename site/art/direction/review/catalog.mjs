import { readdir, readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { parse } from 'yaml';

const root = new URL('../../../../', import.meta.url);

export async function readCatalog() {
  const domains = await readdir(new URL('domains/', root), { withFileTypes: true });
  const skills = [];
  for (const directory of domains.filter(entry => entry.isDirectory())) {
    const base = new URL(`domains/${directory.name}/`, root);
    const manifest = JSON.parse(await readFile(new URL('domain.json', base), 'utf8'));
    const entries = await readdir(new URL('skills/', base), { withFileTypes: true });
    for (const entry of entries.filter(item => item.isDirectory())) {
      const source = await readFile(new URL(`skills/${entry.name}/SKILL.md`, base), 'utf8');
      const frontmatter = source.match(/^---\r?\n([\s\S]*?)\r?\n---/);
      if (!frontmatter) throw new Error(`Missing frontmatter: ${directory.name}/${entry.name}`);
      const metadata = parse(frontmatter[1]);
      skills.push({
        name: metadata.name,
        description: metadata.description,
        domain: manifest.name,
        status: manifest.status,
        keywords: manifest.keywords ?? [],
        source: `https://github.com/jeremiedrazic/my-staff/blob/main/domains/${directory.name}/skills/${entry.name}/SKILL.md`,
        command: `npx skills add jeremiedrazic/my-staff --skill ${metadata.name}`,
      });
    }
  }
  return skills.sort((a, b) => a.domain.localeCompare(b.domain) || a.name.localeCompare(b.name));
}

export const repositoryRoot = fileURLToPath(root);
