export { definiteArticle, definiteArticle as articoloDeterminativo,
  indefiniteArticle, indefiniteArticle as articoloIndeterminativo,
  withArticle, withArticle as conArticolo } from './articles';
export { articulatedPreposition, articulatedPreposition as preposizioneArticolata } from './prepositions';
export { elide, elide as elidi } from './elision';
export { pluralize, pluralize as plurale, pluralizeCount, pluralizeCount as conta } from './plurals';
export { numberToWords, numberToWords as numeroInParole } from './numbers';
export { formatItalianDate, formatItalianDate as dataItaliana, relativeDate, relativeDate as dataRelativa } from './dates';
export type { ArticleOptions, Gender, GrammaticalNumber } from './phonetics';
export type { DefiniteArticle, IndefiniteArticle, WithArticleOptions } from './articles';
export type { Preposition } from './prepositions';
export type { PluralOptions } from './plurals';
export type { DateInput, ItalianDateOptions } from './dates';
