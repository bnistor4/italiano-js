import { inferGender } from './phonetics';
import type { Gender } from './phonetics';

export interface PluralOptions { gender?: Gender }

const irregular = {
  uomo: 'uomini', dio: 'dei', mano: 'mani', uovo: 'uova', braccio: 'braccia',
  dito: 'dita', bue: 'buoi', ala: 'ali', paio: 'paia', miglio: 'miglia',
  centinaio: 'centinaia', migliaio: 'migliaia', osso: 'ossa', labbro: 'labbra',
  ginocchio: 'ginocchia', moglie: 'mogli', tempio: 'templi', valigia: 'valigie',
};
const invariable = new Set(['auto', 'foto', 'moto', 'radio', 'cinema', 'video', 'euro', 'serie', 'specie', 'superficie', 'gorilla', 'sosia']);
const soft = new Set(['amico', 'nemico', 'greco', 'porco', 'medico', 'monaco', 'simpatico', 'antipatico', 'tipico', 'storico', 'psicologo', 'biologo', 'teologo', 'sociologo', 'filologo']);
const tonicI = new Set(['addio', 'avvio', 'brusio', 'fruscio', 'invio', 'pendio', 'rinvio', 'ronzio', 'zio']);
const tonicIa = new Set(['allergia', 'bugia', 'energia', 'liturgia', 'magia', 'nostalgia', 'scia']);

function pluralKey(key: string, gender?: Gender): string {
  if (Object.hasOwn(irregular, key)) return irregular[key as keyof typeof irregular];
  if (invariable.has(key)) return key;
  const resolvedGender = gender ?? inferGender(key);
  if (/[cg]ia$/u.test(key)) {
    const keepI = tonicIa.has(key) || !/[^aeiouàèéìòóù][cg]ia$/u.test(key);
    return key.slice(0, keepI ? -1 : -2) + 'e';
  }
  if (/[cg]a$/u.test(key)) return key.slice(0, -1) + 'h' + (resolvedGender === 'masculine' ? 'i' : 'e');
  if (/[cg]o$/u.test(key)) return key.slice(0, -1) + (soft.has(key) ? 'i' : 'hi');
  if (key.endsWith('io') && !tonicI.has(key)) return key.slice(0, -1);
  if (key.endsWith('a')) return key.slice(0, -1) + (resolvedGender === 'masculine' ? 'i' : 'e');
  if (/[eo]$/u.test(key)) return key.slice(0, -1) + 'i';
  return key;
}

export function pluralize(word: string, options: PluralOptions = {}): string {
  const noun = word.trim();
  const normalized = noun.normalize('NFC');
  const key = normalized.toLowerCase();
  if (!/^\p{L}+$/u.test(normalized) || (/^[A-Z]{1,4}$/u.test(noun) && !Object.hasOwn(irregular, key))) return noun;
  const plural = pluralKey(key, options.gender);
  if (plural === key) return noun;
  if (noun === noun.toUpperCase()) return plural.toUpperCase();
  return noun[0] === noun[0].toUpperCase() ? plural[0].toUpperCase() + plural.slice(1) : plural;
}

export function pluralizeCount(count: number, singular: string, options?: PluralOptions): string {
  if (!Number.isFinite(count)) throw new RangeError('Expected a finite count');
  const noun = count === 1 ? singular.trim() : pluralize(singular, options);
  return noun ? `${count} ${noun}` : String(count);
}
