export function filterSkills(skills, { query = '', domain = 'all', status = 'all' } = {}) {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const results = skills.filter(skill => {
    const text = `${skill.name} ${skill.description} ${skill.domain} ${skill.keywords.join(' ')}`.toLowerCase();
    return (domain === 'all' || skill.domain === domain)
      && (status === 'all' || skill.status === status)
      && terms.every(term => text.includes(term));
  });
  if (!terms.length) return results;
  const relevance = skill => terms.filter(term => skill.name.toLowerCase().includes(term)).length;
  return results.sort((a, b) => relevance(b) - relevance(a));
}

export const weatherNames = Object.freeze({ clear: 'Clear skies', clouds: 'Cloudy skies', rain: 'Rain', snow: 'Snow', mist: 'Mist' });

export function describeWeather(weather, hour) {
  if (!(weather in weatherNames) || !Number.isInteger(hour) || hour < 0 || hour > 23) {
    throw new RangeError('Choose a supported weather condition and an hour from 0 to 23.');
  }
  return `${weatherNames[weather]} at ${String(hour).padStart(2, '0')}:00`;
}

export function isNight(hour) {
  return hour < 6 || hour >= 20;
}
