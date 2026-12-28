import { describe, expect, it } from 'vitest';
import { formatItalianDate, numberToWords, relativeDate } from '../src';

describe('numbers in words', () => {
  it.each([
    [0, 'zero'], [-0, 'zero'], [3, 'tre'], [13, 'tredici'], [19, 'diciannove'],
    [21, 'ventuno'], [23, 'ventitré'], [28, 'ventotto'], [81, 'ottantuno'],
    [103, 'centotré'], [180, 'centottanta'], [803, 'ottocentotré'],
    [1_000, 'mille'], [2_000, 'duemila'], [2_003, 'duemilatré'],
    [3_000_000, 'tre milioni'], [23_000_000, 'ventitré milioni'],
    [1_000_000, 'un milione'], [1_000_003, 'un milione tre'],
    [1_000_000_000, 'un miliardo'], [2_001_003_004, 'due miliardi un milione tremilaquattro'],
    [999_999_999_999, 'novecentonovantanove miliardi novecentonovantanove milioni novecentonovantanovemilanovecentonovantanove'],
    [-21, 'meno ventuno'], [0.01, 'zero virgola zero uno'], [-2.05, 'meno due virgola zero cinque'],
    [1.2e-7, 'zero virgola zero zero zero zero zero zero uno due'],
  ])('spells %s', (value, result) => {
    expect(numberToWords(value)).toBe(result);
  });

  it.each([NaN, Infinity, -Infinity, 1e12, -1e12])('rejects %s', value => {
    expect(() => numberToWords(value)).toThrow(RangeError);
  });
});

describe('Italian dates', () => {
  const base = new Date(2026, 0, 1, 8, 15);

  it('formats local dates in all four styles, with optional weekday, ordinal and capitalization', () => {
    expect(formatItalianDate(base)).toBe('1º gennaio 2026');
    expect(formatItalianDate(base, { style: 'full', capitalize: true })).toBe('Giovedì 1º gennaio 2026');
    expect(formatItalianDate(base, { style: 'full', includeWeekday: false })).toBe('1º gennaio 2026');
    expect(formatItalianDate(base, { style: 'medium' })).toBe('1º gen 2026');
    expect(formatItalianDate(base, { style: 'short' })).toBe('01/01/26');
    expect(formatItalianDate(base, { style: 'long', includeWeekday: true, ordinalFirst: false }))
      .toBe('giovedì 1 gennaio 2026');
    expect(formatItalianDate('2026-01-01')).toBe('1º gennaio 2026');
    expect(formatItalianDate(base.getTime())).toBe('1º gennaio 2026');
  });

  it.each([
    [new Date(2025, 11, 29), '3 giorni fa'], [new Date(2025, 11, 31, 23, 59), 'ieri'],
    [new Date(2026, 0, 1, 2, 15), '6 ore fa'], [new Date(2026, 0, 1, 7, 15), '1 ora fa'],
    [new Date(2026, 0, 1, 8, 8), '7 minuti fa'], [new Date(2026, 0, 1, 8, 15, 59), 'adesso'],
    [new Date(2026, 0, 1, 8, 16), 'tra 1 minuto'], [new Date(2026, 0, 1, 10, 15), 'tra 2 ore'],
    [new Date(2026, 0, 1, 22), 'oggi'], [new Date(2026, 0, 2), 'domani'],
    [new Date(2026, 0, 4), 'tra 3 giorni'],
  ])('describes %s relative to the local calendar and time', (value, result) => {
    expect(relativeDate(value, base)).toBe(result);
  });

  it('defaults the reference to the current time and accepts date-only strings', () => {
    expect(relativeDate(new Date())).toBe('adesso');
    expect(relativeDate('2026-01-02', '2026-01-01')).toBe('domani');
  });

  it('rejects empty or invalid dates, including normalized-overflow days', () => {
    expect(() => formatItalianDate('')).toThrow(RangeError);
    expect(() => formatItalianDate('2025-02-29')).toThrow(RangeError);
    expect(() => relativeDate(new Date(NaN), base)).toThrow(RangeError);
    expect(() => relativeDate(base, 'not a date')).toThrow(RangeError);
  });
});
