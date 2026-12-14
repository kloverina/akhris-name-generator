import type { GeneratedName } from '../types.ts';
import {
  allowedVowelPairs,
  examples,
  finalCodas,
  forbiddenFragments,
  initialNuclei,
  initialOnsets,
  lengths,
  medialCodas,
  medialOnsets,
  nuclei,
  syllableCounts,
  type Weighted,
} from './dictionaries.ts';

const VOWELS = new Set(['а', 'е', 'ё', 'и', 'о', 'у', 'ы', 'э', 'ю', 'я']);
const MAX_LENGTH = 6;

function pick<T>(list: readonly T[]): T {
  return list[Math.floor(Math.random() * list.length)];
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

function makeSyllable(first: boolean): string {
  const onset = weighted(first ? initialOnsets : medialOnsets);
  const nucleus = weighted(onset === '' && first ? initialNuclei : nuclei);
  return onset + nucleus;
}

function makeRaw(): string {
  const count = Number(weighted(syllableCounts));
  let out = '';
  for (let i = 0; i < count; i++) {
    out += makeSyllable(i === 0);
    out += i === count - 1 ? weighted(finalCodas) : weighted(medialCodas);
  }
  return out;
}

/** Лайлай: повтор короткого слога. */
function makeReduplicated(): string {
  const syllable = makeSyllable(true) + weighted(medialCodas);
  return syllable.length * 2 <= MAX_LENGTH ? syllable + syllable : syllable;
}

function isValid(name: string): boolean {
  if (name.length < 2 || name.length > MAX_LENGTH) return false;
  if (forbiddenFragments.some((f) => name.includes(f))) return false;
  if ((name.match(/к/g) ?? []).length > 1) return false;
  if (/(.)\1\1/.test(name)) return false;
  if (name.indexOf('я', 1) !== -1) return false;

  for (let i = 1; i < name.length; i++) {
    const prev = name[i - 1];
    const cur = name[i];
    const prevVowel = isVowel(prev);
    const curVowel = isVowel(cur);

    if (prevVowel && curVowel && !allowedVowelPairs.includes(prev + cur)) return false;
    if (i >= 2 && prevVowel && curVowel && isVowel(name[i - 2])) return false;
    // Подряд две согласные: только сонорные, не в начале имени, без «йй».
    if (!prevVowel && !curVowel) {
      if (i === 1) return false;
      if (prev === 'к' || prev === 'в' || cur === 'й') return false;
      if (i >= 2 && !isVowel(name[i - 2])) return false;
    }
  }

  // «Л» и «Я» — самые частые буквы: имена без них реже.
  if (!/[ля]/.test(name) && Math.random() < 0.6) return false;
  return true;
}

function makeName(): string {
  const target = Number(weighted(lengths));
  for (let attempt = 0; attempt < 300; attempt++) {
    const raw = Math.random() < 0.05 ? makeReduplicated() : makeRaw();
    if (raw.length === target && isValid(raw)) return capitalize(raw);
  }
  for (let attempt = 0; attempt < 300; attempt++) {
    const raw = makeRaw();
    if (isValid(raw)) return capitalize(raw);
  }
  return pick(examples);
}

export function generateNarlatvanName(): GeneratedName {
  const value = Math.random() < 0.03 ? pick(examples) : makeName();

  return {
    id: crypto.randomUUID(),
    gender: 'any',
    gradjeId: 'narlatvan',
    parts: [{ kind: 'given', label: 'Имя', value }],
  };
}
