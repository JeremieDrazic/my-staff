import { filterSkills } from './model.mjs';

const titles = {
  'delegate-a-task': 'Delegate a task',
  'builder-contract': 'Own a build',
  'reviewer-contract': 'Review with a contract',
  'rule-to-lint': 'Make a review finding executable',
  'adopt-component-rules': 'Make component rules executable',
  'build-react-component': 'Build a React component',
  'review-react-component': 'Review a React component',
  'write-a-skill': 'Write an agent skill',
};

const subjects = { craft: 'Work practices', frontend: 'React components', 'ai-craft': 'Skill authoring' };

export function getIndexResults(skills, filters) {
  const entries = skills.map(skill => ({ ...skill, keywords: [...skill.keywords, titles[skill.name] ?? '', subjects[skill.domain] ?? ''] }));
  const results = filterSkills(entries, filters);
  if (filters.query.trim()) return results;
  const order = Object.keys(titles);
  const rank = name => order.includes(name) ? order.indexOf(name) : order.length;
  return results.sort((a, b) => rank(a.name) - rank(b.name) || a.name.localeCompare(b.name));
}

export function groupIndexResults(entries) {
  const groups = new Map();
  for (const skill of entries) {
    if (!groups.has(skill.domain)) groups.set(skill.domain, { domain: skill.domain, status: skill.status, entries: [] });
    groups.get(skill.domain).entries.push(skill);
  }
  return [...groups.values()];
}

export function createCatalogPilot({ getSkills, onSelect, hasError }) {
  const query = document.getElementById('index-query');
  const readiness = document.getElementById('index-readiness');
  const domainSelect = document.getElementById('index-domain');
  const navigation = document.getElementById('index-subjects');
  const container = document.getElementById('index-entries');
  const reset = document.getElementById('index-reset');
  let domain = 'all';
  let populated = false;
  let layout = new URLSearchParams(location.search).get('layout') === 'previous' ? 'previous' : 'chapters';

  function createEntry(skill) {
    const entry = document.createElement('button');
    entry.type = 'button';
    entry.className = 'index-entry';
    const top = document.createElement('div');
    top.className = 'index-entry-top';
    const title = document.createElement('strong');
    title.textContent = titles[skill.name] ?? skill.name;
    const state = document.createElement('small');
    state.textContent = skill.status;
    top.append(title, state);
    const description = document.createElement('p');
    description.textContent = skill.description.split(/\.\s/)[0] + '.';
    const identifier = document.createElement('small');
    identifier.textContent = layout === 'chapters' ? skill.name : `${skill.domain} / ${skill.name}`;
    entry.append(top, description, identifier);
    entry.addEventListener('click', () => onSelect(skill));
    return entry;
  }

  function render() {
    document.getElementById('catalog-pilot').dataset.layout = layout;
    document.querySelectorAll('[data-index-layout]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.indexLayout === layout)));
    document.getElementById('index-title').textContent = layout === 'chapters' ? 'Skills' : 'The skill index';
    document.querySelector('.index-heading > p').textContent = layout === 'chapters' ? 'Methods for the work you hand to agents.' : 'Find a method for the work ahead.';
    const skills = getSkills();
    if (!populated && skills.length) {
      const domains = [...new Set(skills.map(skill => skill.domain))].sort((a, b) => {
        const order = ['craft', 'frontend', 'ai-craft'];
        const rank = value => order.includes(value) ? order.indexOf(value) : order.length;
        return rank(a) - rank(b) || a.localeCompare(b);
      });
      ['all', ...domains].forEach(value => {
        const button = document.createElement('button');
        button.type = 'button';
        button.dataset.domain = value;
        button.textContent = value === 'all' ? 'All skills' : subjects[value] ?? value;
        button.addEventListener('click', () => {
          domain = value;
          domainSelect.value = value;
          render();
        });
        navigation.append(button);
        if (value !== 'all') {
          const option = document.createElement('option');
          option.value = value;
          option.textContent = subjects[value] ?? value;
          domainSelect.append(option);
        }
      });
      populated = true;
    }

    navigation.querySelectorAll('button').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.domain === domain)));
    const results = getIndexResults(skills, { query: query.value, domain, status: readiness.value });
    document.getElementById('index-count').textContent = hasError() ? 'The index is unavailable' : `${results.length} ${results.length === 1 ? 'skill' : 'skills'}`;
    reset.hidden = !query.value && domain === 'all' && readiness.value === 'all';
    container.replaceChildren();

    if (!results.length) {
      const empty = document.createElement('p');
      empty.className = 'index-empty';
      empty.textContent = hasError() ? 'Reload the review to try again.' : 'No entries match this search. Try another task or clear the filters.';
      container.append(empty);
      return;
    }

    if (layout === 'previous') {
      results.forEach(skill => container.append(createEntry(skill)));
      return;
    }
    const groups = groupIndexResults(results);
    const grid = document.createElement('div');
    grid.className = `chapter-grid${groups.length === 1 ? ' single-chapter' : ''}`;
    const columns = Array.from({ length: groups.length > 1 ? 2 : 1 }, () => {
      const column = document.createElement('div');
      column.className = 'chapter-column';
      grid.append(column);
      return column;
    });
    groups.forEach((group, index) => {
      const section = document.createElement('section');
      section.className = 'skill-chapter';
      const header = document.createElement('header');
      const heading = document.createElement('h2');
      heading.textContent = subjects[group.domain] ?? group.domain;
      const metadata = document.createElement('small');
      metadata.textContent = `${group.domain} · ${group.status}`;
      header.append(heading, metadata);
      section.append(header);
      group.entries.forEach(skill => section.append(createEntry(skill)));
      columns[index === 0 ? 0 : columns.length - 1].append(section);
    });
    container.append(grid);
  }

  document.getElementById('index-form').addEventListener('submit', event => event.preventDefault());
  query.addEventListener('input', render);
  readiness.addEventListener('change', render);
  domainSelect.addEventListener('change', () => { domain = domainSelect.value; render(); });
  reset.addEventListener('click', () => {
    query.value = '';
    readiness.value = 'all';
    domain = domainSelect.value = 'all';
    render();
    query.focus();
  });
  document.querySelectorAll('[data-index-layout]').forEach(button => button.addEventListener('click', () => {
    layout = button.dataset.indexLayout;
    render();
  }));
  return { render };
}
