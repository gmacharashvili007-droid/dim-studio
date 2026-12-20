import test from 'node:test';
import assert from 'node:assert/strict';
import {
  filterMediaByCategory,
  formatBookingReference,
  validateBookingForm,
  wrapIndex,
} from './booking';
import { ALL_MEDIA } from '../data/media';

test('validateBookingForm rejects empty required fields', () => {
  const res = validateBookingForm({
    name: ' ',
    phone: '123',
    email: '',
    weddingDate: '',
    selectedServices: [],
    notes: '',
  });
  assert.equal(res.valid, false);
  assert.equal(res.errors.name, true);
  assert.equal(res.errors.phone, true);
  assert.equal(res.errors.date, true);
  assert.equal(res.errors.services, true);
});

test('validateBookingForm accepts valid Georgian phone and selected services', () => {
  const res = validateBookingForm({
    name: 'ნინო და გიორგი',
    phone: '558 79 23 06',
    email: '',
    weddingDate: '2026-09-12',
    selectedServices: ['sony-4k', 'photo-session'],
    notes: 'Tbilisi',
  });
  assert.equal(res.valid, true);
  assert.deepEqual(res.errors, {});
});

test('filterMediaByCategory returns all items and filters cinema videos properly', () => {
  assert.equal(filterMediaByCategory(ALL_MEDIA, 'all').length, 15);
  const cinema = filterMediaByCategory(ALL_MEDIA, 'cinema');
  assert.equal(cinema.length, 5);
  assert.ok(cinema.every((item) => item.type === 'video'));
  const portraits = filterMediaByCategory(ALL_MEDIA, 'portraits');
  assert.equal(portraits.length, 3);
  assert.ok(portraits.every((item) => item.type === 'image'));
});

test('formatBookingReference builds deterministic DIM code', () => {
  assert.equal(formatBookingReference('Nino Giorgi', '2026-08-22'), 'DIM-260822-NG');
});

test('wrapIndex loops cleanly in both directions', () => {
  assert.equal(wrapIndex(0, -1, 5), 4);
  assert.equal(wrapIndex(4, 1, 5), 0);
  assert.equal(wrapIndex(2, 1, 5), 3);
});
