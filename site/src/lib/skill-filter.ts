export function matchesSkill(searchable: string, entryDomain: string, query: string, selectedDomain: string): boolean {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return (!selectedDomain || selectedDomain === entryDomain) && terms.every(term => searchable.toLowerCase().includes(term));
}
