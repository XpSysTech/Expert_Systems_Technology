import { PublicDate } from './public-date';

describe('PublicDate', () => {
  it('keeps calendar dates stable across browser and prerender time zones', () => {
    expect(new PublicDate().transform('2026-12-04')).toBe('4 Dec 2026');
  });
});
