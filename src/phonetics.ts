export type Gender = 'masculine' | 'feminine';
export type GrammaticalNumber = 'singular' | 'plural';

export interface ArticleOptions {
  gender?: Gender;
  number?: GrammaticalNumber;
}

const feminine = new Set([
  'mano', 'mani', 'radio', 'foto', 'moto', 'auto', 'crisi', 'ipotesi', 'analisi',
  'ala', 'ali', 'arte', 'chiave', 'classe', 'frase', 'luce', 'notte', 'madre',
  'neve', 'pace', 'parte', 'pelle', 'rete', 'voce', 'fine', 'città', 'virtù',
  'spiagge', 'valigie', 'farmacie', 'uova', 'braccia', 'dita',
]);
const masculine = new Set([
  'problema', 'tema', 'sistema', 'cinema', 'programma', 'poeta', 'pilota',
  'papà', 'gorilla', 'pianeta', 'clima', 'dramma', 'fantasma', 'telegramma',
  'sosia', 'diploma', 'monarca', 'duca',
]);
const plurals = new Set([
  'ali', 'dei', 'buoi', 'uomini', 'gnocchi', 'mani', 'uova', 'braccia', 'dita',
  'spiagge', 'valigie', 'farmacie', 'case', 'isole', 'idee', 'amiche', 'psicologhe',
]);
const singularI = new Set(['crisi', 'ipotesi', 'analisi', 'sintesi', 'tesi', 'genesi', 'diagnosi', 'brindisi', 'sci', 'kiwi', 'taxi', 'sushi', 'alibi', 'safari', 'bonsai']);

export function wordKey(word: string): string {
  return word.trim().normalize('NFC').toLowerCase().split(/\s/u, 1)[0];
}

export function classifyStart(word: string): 'vowel' | 'special' | 'ordinary' {
  const key = wordKey(word);
  if (/^(?:[ijy][aeiouàèéìòóù]|[yzx]|gn|ps|pn|s[bcdfghjklmnpqrstvwxyz])/u.test(key)) {
    return 'special';
  }
  return /^h?[aeiouàèéìòóù]/u.test(key) ? 'vowel' : 'ordinary';
}

export function inferNumber(noun: string): GrammaticalNumber {
  return plurals.has(noun) || (noun.endsWith('i') && !singularI.has(noun))
    ? 'plural' : 'singular';
}

export function inferGender(noun: string, number: GrammaticalNumber = 'singular'): Gender {
  return feminine.has(noun) || (!masculine.has(noun) && (
    number === 'plural' ? noun.endsWith('e') : /[aàù]$/u.test(noun)
  )) ? 'feminine' : 'masculine';
}
