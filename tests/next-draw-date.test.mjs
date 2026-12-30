import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nextDrawDateISO } from '../scripts/next-draw-date.mjs';

const DAILY = [0, 1, 2, 3, 4, 5, 6];
const POWERBALL = [1, 3, 6];
const MEGA = [2, 5];

test('a daily game draws again the same evening', () => {
  assert.equal(nextDrawDateISO(DAILY, '2026-12-28', new Date('2026-12-29T16:54:00Z')), '2026-12-29');
});
test('Powerball and Mega Millions skip to their next draw day', () => {
  assert.equal(nextDrawDateISO(POWERBALL, '2026-12-28', new Date('2026-12-29T16:54:00Z')), '2026-12-30');
  assert.equal(nextDrawDateISO(MEGA, '2026-12-25', new Date('2026-12-26T15:26:00Z')), '2026-12-29');
});
test('late results on a draw day still point at that day', () => {
  assert.equal(nextDrawDateISO(POWERBALL, '2026-12-26', new Date('2026-12-28T16:00:00Z')), '2026-12-28');
});
test('very late results never give a date in the past', () => {
  assert.equal(nextDrawDateISO(POWERBALL, '2026-12-21', new Date('2026-12-29T16:00:00Z')), '2026-12-30');
});
test('"today" is New York\'s date, not UTC\'s', () => {
  assert.equal(nextDrawDateISO(DAILY, '2026-12-14', new Date('2026-12-16T04:01:00Z')), '2026-12-15');
});
