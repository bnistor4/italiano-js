export type DateInput = Date | string | number;
export interface ItalianDateOptions {
  style?: 'full' | 'long' | 'medium' | 'short';
  ordinalFirst?: boolean;
  includeWeekday?: boolean;
  capitalize?: boolean;
}

function validDate(value: DateInput): Date {
  let date: Date;
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/u.test(value)) {
    const [year, month, day] = value.split('-').map(Number);
    date = new Date(0);
    date.setFullYear(year, month - 1, day);
    date.setHours(0, 0, 0, 0);
    if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
      throw new RangeError('Expected a valid date');
    }
  } else {
    date = value instanceof Date ? value : new Date(value);
  }
  if (Number.isNaN(date.getTime())) throw new RangeError('Expected a valid date');
  return date;
}

export function formatItalianDate(value: DateInput, options: ItalianDateOptions = {}): string {
  const date = validDate(value);
  const { style = 'long', ordinalFirst = true, includeWeekday = style === 'full', capitalize = false } = options;
  const parts = new Intl.DateTimeFormat('it-IT', {
    year: style === 'short' ? '2-digit' : 'numeric',
    month: style === 'short' ? '2-digit' : style === 'medium' ? 'short' : 'long',
    day: style === 'short' ? '2-digit' : 'numeric',
    weekday: includeWeekday ? 'long' : undefined,
  }).formatToParts(date);
  const result = parts.map(({ type, value }) =>
    type === 'day' && ordinalFirst && style !== 'short' && date.getDate() === 1 ? '1º' : value
  ).join('');
  return capitalize ? result[0].toUpperCase() + result.slice(1) : result;
}

function calendarDay(date: Date): number {
  const utc = new Date(0);
  utc.setUTCFullYear(date.getFullYear(), date.getMonth(), date.getDate());
  return utc.getTime() / 86_400_000;
}

function relativeUnits(amount: number, singular: string, plural: string): string {
  const magnitude = Math.abs(amount);
  const label = `${magnitude} ${magnitude === 1 ? singular : plural}`;
  return amount > 0 ? `tra ${label}` : `${label} fa`;
}

export function relativeDate(value: DateInput, base: DateInput = new Date()): string {
  const date = validDate(value);
  const from = validDate(base);
  const days = calendarDay(date) - calendarDay(from);
  if (days === 1) return 'domani';
  if (days === -1) return 'ieri';
  if (days) return relativeUnits(days, 'giorno', 'giorni');
  const milliseconds = date.getTime() - from.getTime();
  const minutes = Math.trunc(milliseconds / 60_000);
  if (!minutes) return 'adesso';
  const hours = Math.trunc(minutes / 60);
  if (hours >= 12 || hours <= -12) return 'oggi';
  return hours ? relativeUnits(hours, 'ora', 'ore') : relativeUnits(minutes, 'minuto', 'minuti');
}
