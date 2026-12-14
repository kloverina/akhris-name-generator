import type { Gender, GeneratedName, GeneratorParams } from '../types.ts';
import {
  examples,
  forbiddenFragments,
  forbiddenNames,
  styles,
  tradFemaleConsonantEnding,
  tradFemaleOnsets,
  tradFemaleSyllables,
  tradInitialOnsets,
  tradInitialVowels,
  tradMaleCodas,
  tradMaleSyllables,
  tradMedialCodas,
  tradMedialOnsets,
  tradVowels,
  type Weighted,
} from './dictionaries.ts';

/**
 * Традиционный стиль генерируется по звукам из примеров (dictionaries.ts):
 * короткие слоги с «щелчками» П, К, Т, Ц; мужские имена кончаются на согласную,
 * женские — чаще на -ка, -та, -па, -ца.
 *
 * ⚠️ Новый стиль пока МОК: выбирается из готовых примеров.
 * Для генерации нужно больше примеров или правил.
 */

const VOWELS = new Set(['а', 'е', 'ё', 'и', 'о', 'у', 'ы', 'э', 'ю', 'я']);
/** Доля готовых примеров среди традиционных имён. */
const EXAMPLE_SHARE = 0.1;

function pick<T>(items: readonly T[]): T {
  return items[Math.floor(Math.random() * items.length)];
}

function weighted(list: Weighted): string {
  const total = list.reduce((sum, [, w]) => sum + w, 0);
  let roll = Math.random() * total;
  for (const [value, w] of list) {
    roll -= w;
    if (roll <= 0) return value;
  }
  return list[list.length - 1][0];
}

function capitalize(s: string): string {
  return s ? s[0].toUpperCase() + s.slice(1) : s;
}

function isVowel(ch: string): boolean {
  return VOWELS.has(ch);
}

/** Основа имени: открытые и закрытые слоги, последний слог открыт. */
function makeStem(syllables: number): string {
  let out = '';
  for (let i = 0; i < syllables; i++) {
    if (i === 0) {
      const onset = weighted(tradInitialOnsets);
      out += onset + weighted(onset ? tradVowels : tradInitialVowels);
      // Имя с гласной в начале сразу закрывает слог: Ук-т, Ат-ка, Эп-ка.
      if (!onset) {
        out += weighted(tradMedialCodas.filter(([c]) => c !== ''));
        continue;
      }
    } else {
      out += weighted(tradMedialOnsets) + weighted(tradVowels);
    }
    if (i < syllables - 1) out += weighted(tradMedialCodas);
  }
  return out;
}

function makeMale(): string {
  return makeStem(Number(weighted(tradMaleSyllables))) + weighted(tradMaleCodas);
}

function makeFemale(): string {
  if (Math.random() < tradFemaleConsonantEnding) {
    return makeStem(Number(weighted(tradFemaleSyllables)) + 1) + weighted(tradMaleCodas);
  }
  let stem = makeStem(Number(weighted(tradFemaleSyllables)));
  // Часто основа закрыта согласной: Топ-ка, Спак-та, Боп-ка.
  if (Math.random() < 0.6) stem += weighted(tradMedialCodas.filter(([c]) => c !== ''));
  return stem + weighted(tradFemaleOnsets) + 'а';
}

function isValid(name: string, gender: Gender): boolean {
  const max = gender === 'male' ? 11 : 8;
  if (name.length < 3 || name.length > max) return false;
  if (forbiddenFragments.some((f) => name.includes(f))) return false;
  if (forbiddenNames.includes(name)) return false;
  // Без удвоений согласных (тт, кк) и без скоплений больше трёх согласных.
  if (/([^аеёиоуыэюя])\1/.test(name)) return false;
  if (/[^аеёиоуыэюя]{4}/.test(name)) return false;
  // Три согласные подряд — редко и только внутри имени (Кнодптос).
  if (/[^аеёиоуыэюя]{3}$/.test(name)) return false;
  if (/[^аеёиоуыэюя]{3}/.test(name) && Math.random() < 0.7) return false;
  // У женских на согласную — без двойного «щелчка» на конце (Павкац, Ктек).
  if (gender === 'female' && /[^аеёиоуыэюя]{2}$/.test(name)) return false;
  for (let i = 1; i < name.length; i++) {
    if (isVowel(name[i - 1]) && isVowel(name[i])) return false;
  }
  return true;
}

function makeTraditional(gender: Gender): string {
  for (let attempt = 0; attempt < 200; attempt++) {
    const raw = gender === 'male' ? makeMale() : makeFemale();
    if (isValid(raw, gender)) return capitalize(raw);
  }
  return pick(examples.traditional.filter((item) => item.gender === gender)).value;
}

export function generateTaveriaName(params: GeneratorParams): GeneratedName {
  const style = styles.find((item) => item.id === params.options.style) ?? pick(styles);
  const pool = examples[style.id].filter((item) => item.gender === params.gender);

  let value: string;
  let gender: Gender;

  if (style.id === 'traditional' && Math.random() >= EXAMPLE_SHARE) {
    gender = params.gender;
    value = makeTraditional(gender);
  } else {
    const name = pick(pool.length > 0 ? pool : examples[style.id]);
    value = name.value;
    gender = name.gender;
  }

  return {
    id: crypto.randomUUID(),
    gender,
    gradjeId: 'taveria',
    parts: [{ kind: 'given', label: 'Имя', value }],
    note: style.note,
  };
}
