import test from 'node:test';
import assert from 'node:assert/strict';
import { PROJECTS, SKILL_GROUPS } from '../data/portfolioData';
import {
  buildMailtoHref,
  countTotalSkills,
  filterProjects,
  filterSkillGroups,
  getAdjacentProjectId,
  validateContactForm,
} from './portfolioFilters';

test('filterProjects returns all works when category is all', () => {
  const result = filterProjects(PROJECTS, 'all');
  assert.equal(result.length, PROJECTS.length);
});

test('filterProjects filters accurately by category', () => {
  const fullStack = filterProjects(PROJECTS, 'full-stack');
  assert.equal(fullStack.length, 2);
  assert.deepEqual(
    fullStack.map((p) => p.id),
    ['carease', 'employee-management-system']
  );

  const enterprise = filterProjects(PROJECTS, 'enterprise');
  assert.equal(enterprise.length, 1);
  assert.equal(enterprise[0].id, 'pakgas-pso');

  const frontend = filterProjects(PROJECTS, 'frontend');
  assert.equal(frontend.length, 2);
});

test('filterSkillGroups filters by category and keyword search', () => {
  const backendOnly = filterSkillGroups(SKILL_GROUPS, 'backend', '');
  assert.equal(backendOnly.length, 1);
  assert.equal(backendOnly[0].category, 'Backend');

  const reduxMatch = filterSkillGroups(SKILL_GROUPS, 'all', 'redux');
  assert.equal(reduxMatch.length, 1);
  assert.deepEqual(reduxMatch[0].items, ['Redux Toolkit']);

  const noMatch = filterSkillGroups(SKILL_GROUPS, 'all', 'nonexistent-xyz');
  assert.equal(noMatch.length, 0);
  assert.equal(countTotalSkills(noMatch), 0);
});

test('getAdjacentProjectId wraps cleanly in both directions', () => {
  const firstId = PROJECTS[0].id;
  const lastId = PROJECTS[PROJECTS.length - 1].id;

  assert.equal(getAdjacentProjectId(PROJECTS, firstId, 'prev'), lastId);
  assert.equal(getAdjacentProjectId(PROJECTS, lastId, 'next'), firstId);
  assert.equal(getAdjacentProjectId(PROJECTS, firstId, 'next'), PROJECTS[1].id);
});

test('validateContactForm rejects empty or malformed inputs', () => {
  const emptyResult = validateContactForm({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  assert.equal(emptyResult.isValid, false);
  assert.ok(emptyResult.errors.name);
  assert.ok(emptyResult.errors.email);
  assert.ok(emptyResult.errors.message);

  const invalidEmail = validateContactForm({
    name: 'Amina Tariq',
    email: 'not-an-email',
    subject: 'Hiring',
    message: 'We would love to discuss a full stack role.',
  });
  assert.equal(invalidEmail.isValid, false);
  assert.equal(invalidEmail.errors.name, undefined);
  assert.ok(invalidEmail.errors.email);
  assert.equal(invalidEmail.errors.message, undefined);
});

test('validateContactForm accepts valid payload and buildMailtoHref formats cleanly', () => {
  const payload = {
    name: 'Amina Tariq',
    email: 'amina@example.com',
    subject: 'Frontend Engineer Role',
    message: 'Hi Bilal, we were impressed by your Pakistan State Oil migration work.',
  };

  const result = validateContactForm(payload);
  assert.equal(result.isValid, true);
  assert.deepEqual(result.errors, {});

  const href = buildMailtoHref('shaikhmuhammadbilal03@gmail.com', payload);
  assert.ok(href.startsWith('mailto:shaikhmuhammadbilal03@gmail.com?'));
  assert.ok(href.includes('Frontend+Engineer+Role'));
});
