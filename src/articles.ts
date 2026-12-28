import { classifyStart, inferGender, inferNumber, wordKey } from './phonetics';
import type { ArticleOptions } from './phonetics';

export type DefiniteArticle = 'il' | 'lo' | "l'" | 'la' | 'i' | 'gli' | 'le';
export type IndefiniteArticle = 'un' | 'uno' | "un'" | 'una';
export interface WithArticleOptions extends ArticleOptions {
  type?: 'definite' | 'indefinite';
}

export function definiteArticle(word: string, options: ArticleOptions = {}): DefiniteArticle | '' {
  const key = wordKey(word);
  if (!key) return '';
  const number = options.number ?? inferNumber(key);
  const gender = options.gender ?? inferGender(key, number);
  const start = classifyStart(key);
  if (number === 'plural') {
    if (gender === 'feminine') return 'le';
    return start !== 'ordinary' || key === 'dei' || key === 'dèi' || key === 'dio' ? 'gli' : 'i';
  }
  if (start === 'vowel') return "l'";
  if (gender === 'feminine') return 'la';
  return start === 'special' ? 'lo' : 'il';
}

export function indefiniteArticle(word: string, options: ArticleOptions = {}): IndefiniteArticle | '' {
  const key = wordKey(word);
  if (!key || (options.number ?? inferNumber(key)) === 'plural') return '';
  const gender = options.gender ?? inferGender(key);
  const start = classifyStart(key);
  if (gender === 'feminine') return start === 'vowel' ? "un'" : 'una';
  return start === 'special' ? 'uno' : 'un';
}

export function joinWord(first: string, next: string): string {
  return first && next ? first + (first.endsWith("'") ? '' : ' ') + next : first || next;
}

export function withArticle(word: string, options: WithArticleOptions = {}): string {
  const noun = word.trim();
  const article = options.type === 'indefinite' ? indefiniteArticle(noun, options) : definiteArticle(noun, options);
  return joinWord(article, noun);
}
