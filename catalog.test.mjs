import { test } from 'node:test';
import assert from 'node:assert/strict';
import { filterPets, pets } from './catalog.mjs';

test('species filters include only matching profiles', () => {
  assert.ok(pets.length > 2);
  assert.ok(filterPets({ species: 'dog' }).length > 0);
  assert.ok(filterPets({ species: 'dog' }).every(p => p.species === 'dog'));
  assert.ok(filterPets({ species: 'cat' }).every(p => p.species === 'cat'));
});
test('search is case-insensitive and trims whitespace', () => {
  assert.deepEqual(filterPets({ query: '  МИРА  ' }).map(p=>p.name), ['Мира']);
});
test('filters compose and unknown names give an empty catalog', () => {
  assert.equal(filterPets({ species: 'cat', query: 'Мира' }).length, 0);
  assert.equal(filterPets({ query: 'неизвестно' }).length, 0);
});
