const menu = document.querySelector<HTMLDetailsElement>('[data-menu]');
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu?.open) {
    menu.open = false;
    menu.querySelector<HTMLElement>('summary')?.focus();
  }
});

const search = document.querySelector<HTMLInputElement>('[data-skill-search]');
const entries = [...document.querySelectorAll<HTMLLIElement>('[data-skills-list] > li')];
search?.addEventListener('input', () => {
  const terms = search.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  let visible = 0;
  entries.forEach(entry => {
    const matches = terms.every(term => entry.dataset.search?.includes(term));
    entry.hidden = !matches;
    if (matches) visible++;
  });
  const count = document.querySelector('[data-result-count]');
  if (count) count.textContent = `${visible} ${visible === 1 ? 'skill' : 'skills'}`;
  const empty = document.querySelector<HTMLElement>('[data-search-empty]');
  if (empty) empty.hidden = visible !== 0;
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
