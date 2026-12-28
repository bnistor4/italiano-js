const units = ['zero', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove',
  'dieci', 'undici', 'dodici', 'tredici', 'quattordici', 'quindici', 'sedici', 'diciassette',
  'diciotto', 'diciannove'];
const tens = ['', '', 'venti', 'trenta', 'quaranta', 'cinquanta', 'sessanta', 'settanta', 'ottanta', 'novanta'];

function belowThousand(n: number): string {
  if (n < 20) return units[n];
  if (n < 100) {
    const unit = n % 10;
    const ten = tens[Math.floor(n / 10)];
    return (unit === 1 || unit === 8 ? ten.slice(0, -1) : ten) + (unit ? units[unit] : '');
  }
  const hundreds = Math.floor(n / 100);
  const rest = n % 100;
  return (hundreds === 1 ? '' : units[hundreds]) + (rest === 8 || (rest >= 80 && rest < 90) ? 'cent' : 'cento')
    + (rest ? belowThousand(rest) : '');
}

function accentTre(word: string): string {
  return word !== 'tre' && word.endsWith('tre') ? word.slice(0, -1) + 'é' : word;
}

function integerWords(value: number): string {
  let remaining = value;
  const groups: string[] = [];
  for (const [scale, singular, plural] of [[1e9, 'miliardo', 'miliardi'], [1e6, 'milione', 'milioni']] as const) {
    const count = Math.floor(remaining / scale);
    if (count) groups.push(count === 1 ? `un ${singular}` : `${accentTre(belowThousand(count))} ${plural}`);
    remaining %= scale;
  }
  const thousands = Math.floor(remaining / 1000);
  const rest = remaining % 1000;
  const tail = (thousands === 1 ? 'mille' : thousands ? belowThousand(thousands) + 'mila' : '')
    + (rest ? belowThousand(rest) : '');
  if (tail) groups.push(accentTre(tail));
  return groups.join(' ') || 'zero';
}

function decimalDigits(value: number): string {
  const [mantissa, exponent] = String(value).split('e-');
  const [whole, fraction = ''] = mantissa.split('.');
  return exponent ? '0'.repeat(Number(exponent) - whole.length) + whole + fraction : fraction;
}

export function numberToWords(n: number): string {
  if (!Number.isFinite(n) || Math.abs(n) >= 1e12) throw new RangeError('Expected a finite number with magnitude below 1 trillion');
  const abs = Math.abs(n);
  const digits = decimalDigits(abs);
  return (n < 0 ? 'meno ' : '') + integerWords(Math.floor(abs))
    + (digits ? ' virgola ' + [...digits].map(digit => units[Number(digit)]).join(' ') : '');
}
