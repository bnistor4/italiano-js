import { describe, expect, it } from 'vitest';
import {
  articulatedPreposition, definiteArticle, elide, indefiniteArticle,
  pluralize, pluralizeCount, withArticle,
} from '../src';
import * as api from '../src';
import type { Preposition } from '../src';

describe('articles', () => {
  it.each([
    ['libro', 'il libro'], ['psicologo', 'lo psicologo'], ['pneumatico', 'lo pneumatico'],
    ['gnomo', 'lo gnomo'], ['gnocchi', 'gli gnocchi'], ['idea', "l'idea"],
    ['studente', 'lo studente'], ['zaino', 'lo zaino'], ['zaini', 'gli zaini'],
    ['xilofono', 'lo xilofono'], ['yogurt', 'lo yogurt'], ['hotel', "l'hotel"],
    ['iato', 'lo iato'], ['uomo', "l'uomo"], ['uomini', 'gli uomini'],
    ['dei', 'gli dei'], ['dèi', 'gli dèi'], ['dio', 'il dio'], ['casa', 'la casa'],
    ['case', 'le case'], ['libri', 'i libri'], ['mani', 'le mani'], ['crisi', 'la crisi'],
    ['psicologa', 'la psicologa'], ['rete', 'la rete'], ['tema', 'il tema'],
    ['agenda', "l'agenda"], ['  ÉLITE ', "l'ÉLITE"],
  ])('uses the definite article for %s', (noun, phrase) => {
    expect(withArticle(noun)).toBe(phrase);
  });

  it.each([
    ['idea', "un'idea"], ['amico', 'un amico'], ['amica', "un'amica"],
    ['yogurt', 'uno yogurt'], ['studente', 'uno studente'], ['casa', 'una casa'],
    ['mano', 'una mano'], ['problema', 'un problema'], ['auto', "un'auto"],
  ])('uses the indefinite article for %s', (noun, phrase) => {
    expect(withArticle(noun, { type: 'indefinite' })).toBe(phrase);
  });

  it('accepts gender and number overrides without changing the noun', () => {
    expect(definiteArticle('città', { number: 'plural' })).toBe('le');
    expect(definiteArticle('pilota', { gender: 'feminine' })).toBe('la');
    expect(definiteArticle('nave', { gender: 'feminine', number: 'singular' })).toBe('la');
    expect(indefiniteArticle('gnocchi', { number: 'plural' })).toBe('');
    expect(indefiniteArticle('gnocchi')).toBe('');
    expect(withArticle('case', { number: 'plural', type: 'indefinite' })).toBe('case');
  });

  it('leaves an empty noun empty', () => {
    expect(definiteArticle('   ')).toBe('');
    expect(indefiniteArticle('')).toBe('');
    expect(withArticle('')).toBe('');
  });
});

describe('articulated prepositions', () => {
  it.each([
    ['di', ['del', 'dello', "dell'", 'della', 'dei', 'degli', 'delle']],
    ['a', ['al', 'allo', "all'", 'alla', 'ai', 'agli', 'alle']],
    ['da', ['dal', 'dallo', "dall'", 'dalla', 'dai', 'dagli', 'dalle']],
    ['in', ['nel', 'nello', "nell'", 'nella', 'nei', 'negli', 'nelle']],
    ['su', ['sul', 'sullo', "sull'", 'sulla', 'sui', 'sugli', 'sulle']],
  ] as const)('contracts %s with all seven articles', (prep, forms) => {
    ['libro', 'psicologo', 'Italia', 'casa', 'libri', 'gnocchi', 'case'].forEach((noun, i) => {
      expect(articulatedPreposition(prep, noun)).toBe(forms[i] + (i === 2 ? '' : ' ') + noun);
    });
  });

  it.each(['con', 'per', 'tra', 'fra'] as const)('leaves %s separate from the article', prep => {
    expect(articulatedPreposition(prep, 'amica')).toBe(`${prep} l'amica`);
  });

  it('handles overrides, missing words and unsupported prepositions safely', () => {
    expect(articulatedPreposition('su', 'isola')).toBe("sull'isola");
    expect(articulatedPreposition('in', 'città', { number: 'plural' })).toBe('nelle città');
    expect(articulatedPreposition('da', ' ')).toBe('da');
    expect(articulatedPreposition('constructor' as Preposition, 'libro')).toBe('constructor il libro');
  });
});

describe('elision', () => {
  it.each([
    ['lo', 'uomo', "l'uomo"], ['la', 'amica', "l'amica"], ['una', 'idea', "un'idea"],
    ['di', 'accordo', "d'accordo"], ['ci', 'è', "c'è"], ['CI', 'È', "C'È"],
    ['Questa', 'estate', "Quest'estate"], ['quello', 'albero', "quell'albero"],
    ['bello', 'amico', "bell'amico"], ['santa', 'Anna', "sant'Anna"],
    ['grande', 'uomo', "grand'uomo"], ['mi', 'ama', "m'ama"], ['ti', 'amo', "t'amo"],
    ['si', 'è', "s'è"], ['vi', 'è', "v'è"], ['ne', 'è', "n'è"],
    ['ci', 'andiamo', 'ci andiamo'], ['lo', 'iato', 'lo iato'], ['un', 'amico', 'un amico'],
    ['casa', 'alta', 'casa alta'], ['', 'idea', 'idea'], ['la', '', 'la'], ['', ' ', ''],
  ])('joins %j and %j', (left, right, result) => {
    expect(elide(left, right)).toBe(result);
  });
});

describe('plurals', () => {
  it.each([
    ['libro', 'libri'], ['casa', 'case'], ['ponte', 'ponti'], ['problema', 'problemi'],
    ['amica', 'amiche'], ['riga', 'righe'], ['monarca', 'monarchi'], ['fuoco', 'fuochi'],
    ['lago', 'laghi'], ['amico', 'amici'], ['psicologo', 'psicologi'], ['spiaggia', 'spiagge'],
    ['valigia', 'valigie'], ['farmacia', 'farmacie'], ['allergia', 'allergie'], ['bacio', 'baci'],
    ['zio', 'zii'], ['città', 'città'], ['città', 'città'], ['film', 'film'],
    ['crisi', 'crisi'], ['foto', 'foto'], ['GPS', 'GPS'], ['UE', 'UE'],
    ['uomo', 'uomini'], ['dio', 'dei'], ['Mano', 'Mani'], ['UOMO', 'UOMINI'],
    ['uovo', 'uova'], ['braccio', 'braccia'], ['dito', 'dita'], ['bue', 'buoi'], ['ala', 'ali'],
    ['', ''], ['  ', ''],
  ])('pluralizes %j', (noun, result) => {
    expect(pluralize(noun)).toBe(result);
  });

  it('counts and permits a gender override', () => {
    expect(pluralizeCount(1, 'messaggio')).toBe('1 messaggio');
    expect(pluralizeCount(3, 'messaggio')).toBe('3 messaggi');
    expect(pluralizeCount(0, 'poeta')).toBe('0 poeti');
    expect(pluralizeCount(2, 'collega', { gender: 'masculine' })).toBe('2 colleghi');
    expect(pluralizeCount(2, ' ')).toBe('2');
    expect(() => pluralizeCount(Infinity, 'libro')).toThrow(RangeError);
  });
});

it('exports the Italian names as aliases of the same functions', () => {
  expect(api.articoloDeterminativo).toBe(api.definiteArticle);
  expect(api.articoloIndeterminativo).toBe(api.indefiniteArticle);
  expect(api.conArticolo).toBe(api.withArticle);
  expect(api.preposizioneArticolata).toBe(api.articulatedPreposition);
  expect(api.elidi).toBe(api.elide);
  expect(api.plurale).toBe(api.pluralize);
  expect(api.conta).toBe(api.pluralizeCount);
  expect(api.numeroInParole).toBe(api.numberToWords);
  expect(api.dataItaliana).toBe(api.formatItalianDate);
  expect(api.dataRelativa).toBe(api.relativeDate);
});
