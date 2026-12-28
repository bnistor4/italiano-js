import { joinWord } from './articles';
import { classifyStart } from './phonetics';

const stems = {
  lo: 'l', la: 'l', una: 'un', di: 'd', ci: 'c',
  questo: 'quest', questa: 'quest', quello: 'quell', quella: 'quell',
  bello: 'bell', bella: 'bell', santo: 'sant', santa: 'sant', grande: 'grand',
  mi: 'm', ti: 't', si: 's', vi: 'v', ne: 'n',
};

export function elide(first: string, next: string): string {
  const left = first.trim();
  const right = next.trim();
  const key = left.toLowerCase();
  if (
    Object.hasOwn(stems, key) && classifyStart(right) === 'vowel'
    && (key !== 'ci' || /^[eèiéì]/iu.test(right.normalize('NFC')))
  ) {
    const stem = stems[key as keyof typeof stems];
    const cased = left === left.toUpperCase() ? stem.toUpperCase()
      : left[0] === left[0].toUpperCase() ? stem[0].toUpperCase() + stem.slice(1) : stem;
    return joinWord(cased + "'", right);
  }
  return joinWord(left, right);
}
