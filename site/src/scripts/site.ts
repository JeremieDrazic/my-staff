import { matchesSkill } from '../lib/skill-filter';

const menu = document.querySelector<HTMLDetailsElement>('[data-menu]');
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu?.open) {
    menu.open = false;
    menu.querySelector<HTMLElement>('summary')?.focus();
  }
});

const search = document.querySelector<HTMLInputElement>('[data-skill-search]');
const entries = [...document.querySelectorAll<HTMLLIElement>('[data-skills-list] > li')];
const domains = [...document.querySelectorAll<HTMLButtonElement>('button[data-domain]')];
let selectedDomain = '';

function updateSkills() {
  let visible = 0;
  entries.forEach(entry => {
    const matches = matchesSkill(entry.dataset.search ?? '', entry.dataset.domain ?? '', search?.value ?? '', selectedDomain);
    entry.hidden = !matches;
    if (matches) visible++;
  });
  const count = document.querySelector('[data-result-count]');
  if (count) count.textContent = `${visible} ${visible === 1 ? 'skill' : 'skills'}`;
  const empty = document.querySelector<HTMLElement>('[data-search-empty]');
  if (empty) empty.hidden = visible !== 0;
}

search?.addEventListener('input', updateSkills);
domains.forEach(button => button.addEventListener('click', () => {
  selectedDomain = button.dataset.domain ?? '';
  domains.forEach(domain => domain.setAttribute('aria-pressed', String(domain === button)));
  updateSkills();
}));
document.addEventListener('keydown', event => {
  const target = event.target as HTMLElement | null;
  if (event.key === '/' && search && !event.ctrlKey && !event.metaKey && !target?.closest('input, textarea, select, [contenteditable]')) {
    event.preventDefault();
    search.focus();
  }
});

document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach(button => button.addEventListener('click', async () => {
  const status = button.closest('section')?.querySelector('[data-copy-status]');
  try {
    await navigator.clipboard.writeText(button.dataset.copy ?? '');
    button.textContent = 'Copied';
    if (status) status.textContent = 'Installation command copied.';
  } catch {
    if (status) status.textContent = 'Select the command and copy it manually.';
  }
}));
