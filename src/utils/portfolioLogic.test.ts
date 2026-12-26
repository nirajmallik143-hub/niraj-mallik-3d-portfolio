import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterMissionItems,
  filterProjects,
  formatInquiryDraftText,
  getMissionCounts,
  getRenderBudget,
  validateInquiry,
} from './portfolioLogic';
import type { MissionItem, ProjectItem } from '../data/portfolioData';

const SAMPLE_PROJECTS: ProjectItem[] = [
  {
    id: 'p1',
    name: 'Sikshya Global AI',
    shortName: 'Sikshya',
    category: 'AI & Education',
    description: 'AI education initiative.',
    detailNote: 'Live',
    technologies: ['AI Application', 'Web'],
    status: 'Live',
    externalUrl: 'https://sikshya-ai-global.netlify.app',
    accentColor: '#3B82F6',
    orbitRadius: 3,
    orbitSpeed: 0.2,
    orbitOffset: 0,
    planetSize: 0.4,
    visualType: 'image',
  },
  {
    id: 'p2',
    name: 'EcoThread',
    shortName: 'EcoThread',
    category: 'Sustainability',
    description: 'Open source sustainability repo.',
    detailNote: 'Repo',
    technologies: ['GitHub', 'Open Source'],
    status: 'Open Source',
    externalUrl: 'https://github.com/Mallikgroup-for-Humanity/EcoThread',
    accentColor: '#8B5CF6',
    orbitRadius: 4,
    orbitSpeed: 0.15,
    orbitOffset: 1,
    planetSize: 0.4,
    visualType: 'image',
  },
  {
    id: 'p3',
    name: 'AgriMind AI',
    shortName: 'AgriMind',
    category: 'Agriculture',
    description: 'Planned agricultural guidance concept.',
    detailNote: 'Concept',
    technologies: ['Agriculture', 'Planned'],
    status: 'Concept / Planned',
    accentColor: '#4F46E5',
    orbitRadius: 5,
    orbitSpeed: 0.1,
    orbitOffset: 2,
    planetSize: 0.35,
    visualType: 'blueprint',
  },
];

const SAMPLE_MISSIONS: MissionItem[] = [
  { id: 'm1', track: 'Portfolio', title: '3D portfolio', status: 'Completed', horizon: '2026', notes: '' },
  { id: 'm2', track: 'Docs', title: 'Guides', status: 'In Progress', horizon: '2027', notes: '' },
  { id: 'm3', track: 'OSS', title: 'Templates', status: 'Planned', horizon: '2027', notes: '' },
  { id: 'm4', track: 'AI', title: 'Agents', status: 'In Progress', horizon: '2027', notes: '' },
];

test('getRenderBudget respects performance modes and reduced motion', () => {
  const staticMode = getRenderBudget('static-2d', false);
  assert.equal(staticMode.useWebGL, false);
  assert.equal(staticMode.particleCount, 0);

  const saver = getRenderBudget('redmi-saver', false);
  assert.equal(saver.maxDpr, 1);
  assert.equal(saver.useShadows, false);
  assert.equal(saver.animateContinuously, true);

  const balancedReduced = getRenderBudget('balanced', true);
  assert.equal(balancedReduced.animateContinuously, false);
  assert.equal(balancedReduced.particleCount, 240);
});

test('filterProjects filters by status and search query', () => {
  assert.equal(filterProjects(SAMPLE_PROJECTS, 'All', '').length, 3);
  assert.deepEqual(
    filterProjects(SAMPLE_PROJECTS, 'Live', '').map((p) => p.id),
    ['p1']
  );
  assert.deepEqual(
    filterProjects(SAMPLE_PROJECTS, 'All', 'github').map((p) => p.id),
    ['p2']
  );
  assert.equal(filterProjects(SAMPLE_PROJECTS, 'Open Source', 'agriculture').length, 0);
});

test('filterMissionItems and getMissionCounts compute exact status buckets', () => {
  const counts = getMissionCounts(SAMPLE_MISSIONS);
  assert.deepEqual(counts, { All: 4, Planned: 1, 'In Progress': 2, Completed: 1 });
  assert.equal(filterMissionItems(SAMPLE_MISSIONS, 'In Progress').length, 2);
  assert.equal(filterMissionItems(SAMPLE_MISSIONS, 'Completed').length, 1);
});

test('validateInquiry catches missing fields and accepts valid input', () => {
  const invalid = validateInquiry({ name: 'A', organization: '', topic: '', message: 'short' });
  assert.equal(invalid.valid, false);
  assert.ok(invalid.errors.name);
  assert.ok(invalid.errors.topic);
  assert.ok(invalid.errors.message);

  const valid = validateInquiry({
    name: 'Aarav Shrestha',
    organization: 'Open Lab',
    topic: 'Open-Source Collaboration',
    message: 'Would love to collaborate on accessible mobile-first tools.',
  });
  assert.equal(valid.valid, true);
  assert.deepEqual(valid.errors, {});
});

test('formatInquiryDraftText produces clean copyable text', () => {
  const text = formatInquiryDraftText({
    name: 'Niraj',
    organization: 'Mallik Group',
    topic: 'AI Research',
    message: 'Let us review the open-source roadmap.',
  });
  assert.match(text, /Name: Niraj/);
  assert.match(text, /Organization: Mallik Group/);
  assert.match(text, /Topic: AI Research/);
});
