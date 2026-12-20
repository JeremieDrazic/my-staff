import { describeWeather, filterSkills, isNight } from './model.mjs';
import { createCatalogPilot } from './catalog-pilot.mjs';

const $ = selector => document.querySelector(selector);
const stage = $('.stage');
const status = $('#review-status');
const dialogs = [...document.querySelectorAll('dialog')];
const reference = $('#reference');
let lastTrigger;
let catalog = [];
let catalogError = false;
let selectedSkill;
let activeScene = 'intro';
let light = 'day';
let weather = 'clear';
let hour = 16;
const catalogPilot = createCatalogPilot({ getSkills: () => catalog, hasError: () => catalogError, onSelect: skill => showSkill(skill) });

function closeDialog(dialog) {
  dialog?.close();
}

function openDialog(id, trigger = document.activeElement) {
  const dialog = document.getElementById(id);
  if (!dialog || dialog.open) return;
  if (!trigger?.closest('dialog')) lastTrigger = trigger;
  dialogs.filter(item => item.open).forEach(item => item.close());
  dialog.showModal();
  if (id === 'search-dialog') $('#skill-query').focus();
}

dialogs.forEach(dialog => {
  dialog.querySelector('[data-close]')?.addEventListener('click', () => closeDialog(dialog));
  dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) closeDialog(dialog);
  });
  dialog.addEventListener('close', () => {
    if (!dialogs.some(item => item.open)) lastTrigger?.focus();
  });
});

document.querySelectorAll('[data-open]').forEach(button => button.addEventListener('click', () => openDialog(button.dataset.open, button)));
document.addEventListener('keydown', event => {
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
    event.preventDefault();
    openDialog('search-dialog');
  }
});

function setScene(scene) {
  activeScene = scene;
  stage.dataset.scene = scene;
  $('#catalog-pilot').hidden = scene !== 'library';
  $('#library-foreground').hidden = scene !== 'library';
  $('#index-comparison').hidden = scene !== 'library';
  reference.src = scene === 'intro' ? '/references/intro-approved.png' : '/references/library-render.png';
  reference.alt = scene === 'intro'
    ? 'Approved intro reference: a wizard overlooks the valley and distant castle.'
    : 'Approved library reference: a grimoire page with lamps overlapping its corners and an owl asleep on its perch.';
  document.querySelectorAll('[data-scene]').forEach(button => {
    if (button.tagName === 'BUTTON') button.setAttribute('aria-pressed', String(button.dataset.scene === scene));
  });
  updateLighting();
  status.textContent = `${scene === 'intro' ? 'Intro' : 'Library'} reference. Open a control to review its layout.`;
}

function updateLighting() {
  stage.dataset.light = light;
  $('.night-reading').hidden = light !== 'night' || activeScene !== 'intro';
  $('#lighting-toggle').setAttribute('aria-pressed', String(light === 'night'));
}

document.querySelectorAll('button[data-scene]').forEach(button => button.addEventListener('click', () => setScene(button.dataset.scene)));
$('#lighting-toggle').addEventListener('click', () => {
  light = light === 'day' ? 'night' : 'day';
  updateLighting();
  status.textContent = light === 'night' ? 'Night readability study. The same image is shaded; this is not the final night animation.' : 'Daytime reference restored.';
});

document.querySelectorAll('[data-menu-action]').forEach(button => button.addEventListener('click', () => {
  const action = button.dataset.menuAction;
  closeDialog($('#menu-dialog'));
  if (action === 'intro') setScene('intro');
  else {
    setScene('library');
    openDialog({ skills: 'search-dialog', docs: 'contents-dialog', about: 'about-dialog' }[action]);
  }
}));
$('#contents-skills').addEventListener('click', () => openDialog('search-dialog'));

function renderResults() {
  const query = $('#skill-query').value;
  const domain = $('#domain-filter').value;
  const readiness = $('#status-filter').value;
  const results = filterSkills(catalog, { query, domain, status: readiness });
  $('#clear-query').hidden = !query;
  $('#reset-filters').hidden = !query && domain === 'all' && readiness === 'all';
  $('#result-count').textContent = catalogError ? 'Skills could not be loaded' : `${results.length} ${results.length === 1 ? 'skill' : 'skills'}`;
  const container = $('#search-results');
  container.replaceChildren();
  if (!results.length) {
    const empty = document.createElement('div');
    empty.className = 'empty-results';
    const title = document.createElement('h3');
    title.textContent = catalogError ? 'The library is unavailable' : 'No matching skills';
    const help = document.createElement('p');
    help.textContent = catalogError ? 'Reload this review to try again.' : 'Try a different task or reset the domain and readiness filters.';
    empty.append(title, help);
    container.append(empty);
    return;
  }
  results.forEach(skill => {
    const row = document.createElement('button');
    row.type = 'button';
    row.className = 'result-row';
    const title = document.createElement('strong');
    title.textContent = skill.name;
    const description = document.createElement('p');
    description.textContent = skill.description.split(/\.\s/)[0] + '.';
    const meta = document.createElement('small');
    meta.textContent = `${skill.domain} · ${skill.status}`;
    const arrow = document.createElement('span');
    arrow.className = 'result-arrow';
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '→';
    row.append(title, description, meta, arrow);
    row.addEventListener('click', () => showSkill(skill));
    container.append(row);
  });
}

function showSkill(skill) {
  selectedSkill = skill;
  $('#skill-title').textContent = skill.name;
  $('#skill-meta').textContent = `Domain: ${skill.domain} · ${skill.status}`;
  $('#skill-description').textContent = skill.description;
  $('#skill-command').textContent = skill.command;
  $('#skill-source').href = skill.source;
  $('#copy-status').textContent = '';
  $('#copy-command').textContent = 'Copy';
  openDialog('skill-dialog');
}

$('#back-to-results').addEventListener('click', () => openDialog('search-dialog'));
$('#copy-command').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(selectedSkill.command);
    $('#copy-command').textContent = 'Copied';
    $('#copy-status').textContent = 'Installation command copied.';
  } catch {
    $('#copy-status').textContent = 'Select the command above and copy it manually.';
  }
});
$('#search-form').addEventListener('submit', event => event.preventDefault());
$('#skill-query').addEventListener('input', renderResults);
$('#domain-filter').addEventListener('change', renderResults);
$('#status-filter').addEventListener('change', renderResults);
$('#clear-query').addEventListener('click', () => { $('#skill-query').value = ''; renderResults(); $('#skill-query').focus(); });
$('#reset-filters').addEventListener('click', () => {
  $('#skill-query').value = '';
  $('#domain-filter').value = 'all';
  $('#status-filter').value = 'all';
  renderResults();
  $('#skill-query').focus();
});

function setWeatherMode(mode) {
  document.querySelectorAll('[data-weather-mode]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.weatherMode === mode)));
  $('#local-weather').hidden = mode !== 'local';
  $('#weather-form').hidden = mode !== 'explore';
  $('.weather-local-time').textContent = `Your local time: ${new Intl.DateTimeFormat('en', { hour: '2-digit', minute: '2-digit' }).format(new Date())}`;
  if (mode === 'local') {
    light = isNight(new Date().getHours()) ? 'night' : 'day';
    updateLighting();
    status.textContent = 'Local mode. Time follows your device; local weather is not connected in this review.';
  }
}
document.querySelectorAll('[data-weather-mode]').forEach(button => button.addEventListener('click', () => setWeatherMode(button.dataset.weatherMode)));
$('#start-exploring').addEventListener('click', () => setWeatherMode('explore'));
$('#return-local').addEventListener('click', () => setWeatherMode('local'));

function updateWeatherSummary() {
  weather = $('#weather-form input[name=weather]:checked').value;
  hour = Number($('#scene-hour').value);
  $('#hour-output').textContent = `${String(hour).padStart(2, '0')}:00`;
  $('#weather-summary').textContent = describeWeather(weather, hour);
}
$('#weather-form').addEventListener('input', updateWeatherSummary);
$('#weather-form').addEventListener('submit', event => {
  event.preventDefault();
  light = isNight(hour) ? 'night' : 'day';
  updateLighting();
  status.textContent = `Exploring: ${describeWeather(weather, hour)}. Lighting preview only; the weather target is selected.`;
  closeDialog($('#weather-dialog'));
});

async function loadCatalog() {
  try {
    const response = await fetch('/api/skills');
    if (!response.ok) throw new Error('Catalog request failed');
    catalog = await response.json();
    const domains = [...new Set(catalog.map(skill => skill.domain))];
    domains.forEach(domain => {
      const option = document.createElement('option');
      option.value = option.textContent = domain;
      $('#domain-filter').append(option);
    });
  } catch {
    catalogError = true;
  }
  renderResults();
  catalogPilot.render();
}

$('.weather-local-time').textContent = `Your local time: ${new Intl.DateTimeFormat('en', { hour: '2-digit', minute: '2-digit' }).format(new Date())}`;
await loadCatalog();
if (new URLSearchParams(location.search).get('scene') === 'library') setScene('library');
