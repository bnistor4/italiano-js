# italiano-js

Micro-libreria TypeScript a zero dipendenze per la grammatica italiana nelle UI e nei template.

A zero-dependency TypeScript micro-library for Italian grammar in UIs and templates.

[Italiano](#italiano) · [English](#english) · [API](#api)

## Italiano

Usa italiano-js per formare espressioni come `lo psicologo`, `un'idea`, `dell'Italia` e `3 messaggi`. Il pacchetto espone moduli ESM e CommonJS, con tipi TypeScript.

Una volta pubblicato su npm:

```sh
npm install italiano-js
```

Dopo aver clonato il repository, esegui `npm ci` e `npm run playground`: apri l'indirizzo indicato da Vite e scegli una categoria o un esempio. Tutti gli esempi usano la libreria direttamente, senza servizi esterni.
Per installare il pacchetto da un clone, esegui `npm run build && npm pack` e installa il file `.tgz` risultante nel tuo progetto.

- Per gli articoli puoi passare `gender: 'masculine' | 'feminine'` e `number: 'singular' | 'plural'`. Le inferenze sono euristiche: se il nome è ambiguo, specifica queste opzioni. `number` seleziona l'articolo: non modifica il nome. L'indeterminativo per un plurale restituisce una stringa vuota.
- `pluralize` lavora su un singolo nome italiano; accetta `gender` e non copre tutte le eccezioni o le forme alternative. `pluralizeCount` usa il singolare solo per `1`.
- `numberToWords` accetta numeri finiti con valore assoluto inferiore a mille miliardi e legge le cifre decimali una per una. Gli zeri finali non vengono conservati da JavaScript.
- Le date accettano un oggetto `Date`, millisecondi Unix o una stringa ISO. `YYYY-MM-DD` è una data di calendario locale. `relativeDate` confronta prima i giorni di calendario; nello stesso giorno usa `adesso` sotto il minuto, ore o minuti sotto le 12 ore e `oggi` altrimenti. Numeri fuori intervallo e date non valide generano un `RangeError`.

## English

Use italiano-js to form phrases such as `lo psicologo`, `un'idea`, `dell'Italia`, and `3 messaggi`. The package provides ESM and CommonJS builds with TypeScript declarations.

Once published to npm:

```sh
npm install italiano-js
```

After cloning the repository, run `npm ci` and `npm run playground`, then open the address printed by Vite and pick a category or an example. The examples run the library directly with no external services.
To install the package from a clone, run `npm run build && npm pack` and install the resulting `.tgz` in your project.

- Article options support `gender: 'masculine' | 'feminine'` and `number: 'singular' | 'plural'`. Any inference is heuristic; specify these options for ambiguous nouns. `number` picks the article but does not change the noun. The indefinite article for a plural is an empty string.
- `pluralize` handles a single Italian noun and accepts a `gender` override; it does not cover every exception or variant. `pluralizeCount` uses the singular only for `1`.
- `numberToWords` accepts finite numbers with absolute values below one trillion and reads decimals digit by digit. JavaScript numbers do not preserve trailing zeros.
- Dates accept a `Date`, Unix milliseconds, or an ISO string. `YYYY-MM-DD` is a local calendar date. `relativeDate` checks calendar days first; on the same day it uses `adesso` below one minute, hours or minutes below 12 hours, and `oggi` otherwise. Out-of-range numbers and invalid dates throw `RangeError`.

## API

| JavaScript | Italiano | Example / Esempio |
| --- | --- | --- |
| `definiteArticle(word, options?)` | `articoloDeterminativo` | `definiteArticle('gnocchi') → 'gli'` |
| `indefiniteArticle(word, options?)` | `articoloIndeterminativo` | `indefiniteArticle('idea') → "un'"` |
| `withArticle(word, options?)` | `conArticolo` | `withArticle('psicologo') → 'lo psicologo'` |
| `articulatedPreposition(prep, word, options?)` | `preposizioneArticolata` | `articulatedPreposition('di', 'Italia') → "dell'Italia"` |
| `elide(first, next)` | `elidi` | `elide('ci', 'è') → "c'è"` |
| `pluralize(word, options?)` | `plurale` | `pluralize('spiaggia') → 'spiagge'` |
| `pluralizeCount(count, word, options?)` | `conta` | `pluralizeCount(3, 'messaggio') → '3 messaggi'` |
| `numberToWords(n)` | `numeroInParole` | `numberToWords(23) → 'ventitré'` |
| `formatItalianDate(date, options?)` | `dataItaliana` | `formatItalianDate('2026-01-01') → '1º gennaio 2026'` |
| `relativeDate(date, baseDate?)` | `dataRelativa` | `relativeDate('2026-01-02', '2026-01-01') → 'domani'` |

```ts
import { conArticolo, preposizioneArticolata, formatItalianDate } from 'italiano-js';

conArticolo('idea', { type: 'indefinite' }); // "un'idea"
preposizioneArticolata('in', 'città', { number: 'plural' }); // 'nelle città'
formatItalianDate('2026-01-01', { style: 'full', capitalize: true }); // 'Giovedì 1º gennaio 2026'
```

- `withArticle`: `type: 'definite' | 'indefinite'` (default: `definite`).
- `articulatedPreposition`: `di`, `a`, `da`, `in`, `su` contract; `con`, `per`, `tra`, `fra` stay separate / non si contraggono.
- `formatItalianDate`: `style: 'full' | 'long' | 'medium' | 'short'` (default: `long`), `ordinalFirst` (default: `true`, except / tranne `short`), `includeWeekday` (default: `true` for / per `full`), `capitalize` (default: `false`).
- `relativeDate`: default `baseDate` is the current time / l'ora corrente.

### Sviluppo / Development

```sh
npm run typecheck
npm test
npm run build             # dist/index.js, dist/index.cjs, dist/index.d.ts, dist/index.d.cts
npm run playground:build  # playground/dist/
```
