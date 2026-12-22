import assert from 'node:assert/strict';
import { test } from 'node:test';
import { matchesSkill } from '../src/lib/skill-filter.ts';

test('domain selection and every search term must match together', () => {
  assert.equal(matchesSkill('Review React component accessibility', 'frontend', '  REACT   review ', 'frontend'), true);
  assert.equal(matchesSkill('Review React component accessibility', 'frontend', 'react', 'craft'), false);
  assert.equal(matchesSkill('Review React component accessibility', 'frontend', 'react install', ''), false);
  assert.equal(matchesSkill('Review React component accessibility', 'frontend', '', ''), true);
});
