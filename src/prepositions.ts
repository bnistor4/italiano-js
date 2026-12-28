import { definiteArticle, joinWord } from './articles';
import type { DefiniteArticle } from './articles';
import type { ArticleOptions } from './phonetics';

const articles: DefiniteArticle[] = ['il', 'lo', "l'", 'la', 'i', 'gli', 'le'];
const contractions = {
  di: ['del', 'dello', "dell'", 'della', 'dei', 'degli', 'delle'],
  a: ['al', 'allo', "all'", 'alla', 'ai', 'agli', 'alle'],
  da: ['dal', 'dallo', "dall'", 'dalla', 'dai', 'dagli', 'dalle'],
  in: ['nel', 'nello', "nell'", 'nella', 'nei', 'negli', 'nelle'],
  su: ['sul', 'sullo', "sull'", 'sulla', 'sui', 'sugli', 'sulle'],
};

export type Preposition = keyof typeof contractions | 'con' | 'per' | 'tra' | 'fra';

export function articulatedPreposition(prep: Preposition, word: string, options?: ArticleOptions): string {
  const noun = word.trim();
  if (!noun) return prep;
  const article = definiteArticle(noun, options);
  const forms = Object.hasOwn(contractions, prep) ? contractions[prep as keyof typeof contractions] : undefined;
  return forms && article
    ? joinWord(forms[articles.indexOf(article)], noun)
    : joinWord(prep, joinWord(article, noun));
}
