import { expect, test } from 'bun:test';

import { clampSlide, slideFromHash } from '../src/lib/components/presentation/slide-navigation.ts';

const slides = [{ id: 'intro' }, { id: 'last-slide' }];

test('resolves slide links and rejects malformed or unknown hashes', () => {
  expect(slideFromHash('#LAST-slide', slides)).toBe(1);
  expect(slideFromHash('#2', slides)).toBe(1);
  expect(slideFromHash('#%', slides)).toBe(-1);
  expect(slideFromHash('#3', slides)).toBe(-1);
});

test('keeps navigation within the deck', () => {
  expect(clampSlide(-1, slides.length)).toBe(0);
  expect(clampSlide(slides.length, slides.length)).toBe(1);
});
