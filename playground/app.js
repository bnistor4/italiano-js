import * as grammar from '../src/index.ts';

const gender = ['gender', 'Genere', [['', 'Automatico'], ['masculine', 'Maschile'], ['feminine', 'Femminile']]];
const number = ['number', 'Numero', [['', 'Automatico'], ['singular', 'Singolare'], ['plural', 'Plurale']]];
const word = ['word', 'Parola', 'text', true];

const topics = [
  {
    label: 'Articoli',
    description: 'Scegli l’articolo giusto in base al suono iniziale, al genere e al numero.',
    fields: [
      ['method', 'Funzione', [
        ['withArticle', 'Parola con articolo'], ['definiteArticle', 'Articolo determinativo'],
        ['indefiniteArticle', 'Articolo indeterminativo'],
      ], true],
      word,
      ['type', 'Tipo di articolo', [['definite', 'Determinativo'], ['indefinite', 'Indeterminativo']], true, 'withArticle'],
      gender, number,
    ],
    defaults: { method: 'withArticle', word: 'psicologo', type: 'definite', gender: '', number: '' },
    examples: [
      ['lo psicologo', {}], ['gli gnocchi', { word: 'gnocchi' }],
      ["un'idea", { word: 'idea', type: 'indefinite' }], ["l'hotel", { word: 'hotel' }],
    ],
    getArgs(v) {
      return [v.word, options(v, 'gender', 'number', ...(v.method === 'withArticle' ? ['type'] : []))];
    },
  },
  {
    label: 'Preposizioni',
    description: 'Unisci una preposizione all’articolo che precede la parola.',
    fields: [
      ['prep', 'Preposizione', ['di', 'a', 'da', 'in', 'su', 'con', 'per', 'tra', 'fra']],
      ['word', 'Parola', 'text'], gender, number,
    ],
    defaults: { method: 'articulatedPreposition', prep: 'di', word: 'Italia', gender: '', number: '' },
    examples: [
      ["dell’Italia", {}], ['dello psicologo', { word: 'psicologo' }],
      ['nel libro', { prep: 'in', word: 'libro' }], ["sull’isola", { prep: 'su', word: 'isola' }],
    ],
    getArgs: v => [v.prep, v.word, options(v, 'gender', 'number')],
  },
  {
    label: 'Elisioni',
    description: 'Verifica quando le parole si uniscono con un apostrofo.',
    fields: [['first', 'Prima parola', 'text'], ['next', 'Seconda parola', 'text']],
    defaults: { method: 'elide', first: 'ci', next: 'è' },
    examples: [
      ["c’è", {}], ["quest’estate", { first: 'questa', next: 'estate' }],
      ["sant’Anna", { first: 'santa', next: 'Anna' }], ['ci andiamo', { next: 'andiamo' }],
    ],
    getArgs: v => [v.first, v.next],
  },
  {
    label: 'Plurali',
    description: 'Trova il plurale di un nome o scrivi il conteggio di un elemento.',
    fields: [
      ['method', 'Funzione', [['pluralize', 'Plurale'], ['pluralizeCount', 'Conteggio']], true],
      ['word', 'Nome al singolare', 'text'], gender,
      ['count', 'Quantità', 'number', true, 'pluralizeCount'],
    ],
    defaults: { method: 'pluralize', word: 'spiaggia', gender: '', count: '3' },
    examples: [
      ['spiagge', {}], ['valigie', { word: 'valigia' }], ['uomini', { word: 'uomo' }],
      ['3 messaggi', { method: 'pluralizeCount', word: 'messaggio' }],
    ],
    getArgs(v) {
      const args = [v.word, options(v, 'gender')];
      return v.method === 'pluralizeCount' ? [readNumber(v.count), ...args] : args;
    },
  },
  {
    label: 'Numeri',
    description: 'Scrivi in lettere un numero intero, negativo o decimale.',
    fields: [['value', 'Numero', 'number', true]],
    defaults: { method: 'numberToWords', value: '23' },
    examples: [
      ['23', {}], ['28', { value: '28' }], ['2.000', { value: '2000' }],
      ['1.000.000', { value: '1000000' }], ['−2,05', { value: '-2.05' }],
    ],
    getArgs: v => [readNumber(v.value)],
  },
  {
    label: 'Date',
    description: 'Formatta una data in italiano o descrivi quanto è lontana da un’altra data.',
    fields: [
      ['method', 'Funzione', [['formatItalianDate', 'Formato italiano'], ['relativeDate', 'Data relativa']], true],
      ['date', 'Data', 'date'],
      ['style', 'Formato', [['long', 'Lungo'], ['full', 'Completo'], ['medium', 'Medio'], ['short', 'Breve']], false, 'formatItalianDate'],
      ['ordinalFirst', 'Primo del mese', [['true', 'Usa 1º'], ['false', 'Usa 1']], false, 'formatItalianDate'],
      ['capitalize', 'Maiuscola iniziale', [['false', 'No'], ['true', 'Sì']], false, 'formatItalianDate'],
      ['includeWeekday', 'Giorno della settimana', [['', 'Automatico'], ['true', 'Mostra'], ['false', 'Nascondi']], true, 'formatItalianDate'],
      ['base', 'Data di riferimento', 'date', false, 'relativeDate'],
    ],
    defaults: { method: 'formatItalianDate', date: '2026-01-01', style: 'long', ordinalFirst: 'true', capitalize: 'false', includeWeekday: '', base: '2026-01-01' },
    examples: [
      ['1º gennaio 2026', {}], ['Giovedì 1º gennaio', { style: 'full', capitalize: 'true' }],
      ['domani', { method: 'relativeDate', date: '2026-01-02' }],
      ['3 giorni fa', { method: 'relativeDate', date: '2025-12-29' }],
    ],
    getArgs(v) {
      if (v.method === 'relativeDate') return v.base ? [v.date, v.base] : [v.date];
      return [v.date, options({ ...v, ordinalFirst: v.ordinalFirst === 'true',
        capitalize: v.capitalize === 'true', includeWeekday: v.includeWeekday && v.includeWeekday === 'true',
      }, 'style', 'ordinalFirst', 'capitalize', 'includeWeekday')];
    },
  },
];

function options(values, ...keys) {
  return Object.fromEntries(keys.filter(key => values[key] !== '').map(key => [key, values[key]]));
}

function readNumber(value) {
  if (value === '') throw new Error('Inserisci un numero.');
  return Number(value);
}

const tabs = document.querySelector('.topics');
const fields = document.querySelector('.fields');
const presets = document.querySelector('.presets');
const output = document.querySelector('#result-value');
const code = document.querySelector('#result-code');

let active = 0;
let selectedExample = 0;
let values = {};

function makeButton(text, pressed, select) {
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = text;
  button.setAttribute('aria-pressed', String(pressed));
  button.addEventListener('click', select);
  return button;
}

function updateResult() {
  const topic = topics[active];
  try {
    const args = topic.getArgs(values);
    if (args.at(-1)?.constructor === Object && !Object.keys(args.at(-1)).length) args.pop();
    code.textContent = `${values.method}(${args.map(arg => JSON.stringify(arg)).join(', ')})`;
    output.textContent = grammar[values.method](...args) || '—';
    output.removeAttribute('data-error');
  } catch (error) {
    const messages = {
      'Expected a valid date': 'Inserisci una data valida.',
      'Expected a finite count': 'Inserisci una quantità finita.',
      'Expected a finite number with magnitude below 1 trillion': 'Inserisci un numero tra −1.000.000.000.000 e 1.000.000.000.000, estremi esclusi.',
    };
    output.textContent = messages[error.message] ?? error.message;
    output.setAttribute('data-error', '');
    code.textContent = '—';
  }
}

function updateControls() {
  for (const control of fields.querySelectorAll('input, select')) {
    const mode = control.dataset.mode;
    control.parentElement.hidden = Boolean(mode && mode !== values.method);
    control.value = values[control.name];
  }
  Array.from(presets.children).forEach((button, i) => button.setAttribute('aria-pressed', String(i === selectedExample)));
}

function createField([name, label, type, wide, mode]) {
  const wrapper = document.createElement('label');
  wrapper.className = wide ? 'field wide' : 'field';
  const title = document.createElement('span');
  title.textContent = label;
  const select = Array.isArray(type);
  const control = document.createElement(select ? 'select' : 'input');
  control.name = name;
  if (mode) control.dataset.mode = mode;
  if (select) {
    for (const item of type) {
      const [value, label] = Array.isArray(item) ? item : [item, item];
      control.add(new Option(label, value));
    }
  } else {
    control.type = type;
    if (type === 'number') control.step = 'any';
  }
  wrapper.append(title, control);
  return wrapper;
}

function selectTopic(index) {
  active = index;
  selectedExample = 0;
  const topic = topics[index];
  values = { ...topic.defaults };
  Array.from(tabs.children).forEach((tab, i) => tab.setAttribute('aria-pressed', String(i === index)));
  document.querySelector('#topic-title').textContent = topic.label;
  document.querySelector('#topic-description').textContent = topic.description;
  fields.replaceChildren(...topic.fields.map(createField));
  presets.replaceChildren(...topic.examples.map(([label, patch], i) => makeButton(label, i === 0, () => {
    selectedExample = i;
    values = { ...topic.defaults, ...patch };
    updateControls();
    updateResult();
  })));
  updateControls();
  updateResult();
}

fields.addEventListener('input', event => {
  selectedExample = -1;
  values[event.target.name] = event.target.value;
  if (event.target.name === 'method') updateControls();
  for (const button of presets.children) button.setAttribute('aria-pressed', 'false');
  updateResult();
});
fields.addEventListener('submit', event => event.preventDefault());
tabs.append(...topics.map(({ label }, i) => makeButton(label, i === 0, () => selectTopic(i))));
selectTopic(0);
