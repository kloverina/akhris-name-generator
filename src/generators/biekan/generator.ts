import type { GeneratedName, GeneratorParams, NamePart } from '../types.ts';
import {
  adultSuffixes,
  birthPatterns,
  consonants,
  examples,
  familyEndings,
  forbiddenFragments,
  forbiddenNames,
  initialVowels,
  placeRoots,
  specialBirthNames,
  specialNote,
  vowels,
  type BiekanExample,
  type Weighted,
} from './dictionaries.ts';

type Form = 'joined' | 'hyphen';

const VOWELS = new Set(['а', 'е', 'ё', 'и', 'о', 'у', 'ы', 'э', 'ю', 'я']);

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

function isVowel(ch: string | undefined): boolean {
  return ch !== undefined && VOWELS.has(ch.toLowerCase());
}

function isForbidden(text: string): boolean {
  const lower = text.toLowerCase().replace(/-/g, '');
  return forbiddenNames.includes(lower) || forbiddenFragments.some((f) => lower.includes(f));
}

/** Больше трёх согласных подряд (включая «й») не читается: Ийдсва, Ийс-Гйи. */
const MAX_CONSONANT_RUN = 3;

function hasLongConsonantRun(text: string): boolean {
  let run = 0;
  for (const ch of text.toLowerCase()) {
    if (ch === '-') continue;
    run = isVowel(ch) ? 0 : run + 1;
    if (run > MAX_CONSONANT_RUN) return true;
  }
  return false;
}

function makeBirth(): string {
  const pattern = weighted(birthPatterns);
  let out = '';
  for (let i = 0; i < pattern.length; i++) {
    const slot = pattern[i];
    if (slot === 'C') out += weighted(consonants);
    else if (slot === 'V') out += weighted(i === 0 ? initialVowels : vowels);
    else out += slot;
  }
  return out.replace(/шя/g, 'ши');
}

function makeAdultSuffix(birth: string): string {
  for (let i = 0; i < 20; i++) {
    const suffix = weighted(adultSuffixes);
    const last = birth[birth.length - 1].toLowerCase();
    const first = suffix[0];
    if (isVowel(last) && isVowel(first)) continue;
    // Одинаковые согласные на стыке (Эйд + де → Эйдде) тоже читаются плохо.
    if (last === first) continue;
    // Второй «й» на стыке плохо читается (Айтйо, Тиййон), поэтому слоги на «й»
    // идут только после детских имён без «й». В примерах (Шиййя) это сохраняется.
    if (first === 'й' && birth.toLowerCase().includes('й')) continue;
    if (hasLongConsonantRun(birth + suffix)) continue;
    return suffix;
  }
  return 'ти';
}

function joinFamily(root: string, ending: string): string {
  let base = root.toLowerCase();
  if (ending === 'ате' && /[еоя]$/.test(base)) base = base.slice(0, -1);
  if (base[base.length - 1] === ending[0]) base = base.slice(0, -1);
  return capitalize(base + ending);
}

function makeFamily(): string {
  const root = Math.random() < 0.75 ? weighted(placeRoots) : makeBirth();
  for (let i = 0; i < 20; i++) {
    const family = joinFamily(root, weighted(familyEndings));
    if (!hasLongConsonantRun(family)) return family;
  }
  // «-ате» начинается с гласной и подходит к любой основе.
  return joinFamily(root, 'ате');
}

function formatAdult(birth: string, suffix: string, form: Form): string {
  return form === 'hyphen'
    ? `${capitalize(birth)}-${capitalize(suffix)}`
    : capitalize(birth + suffix);
}

function resolveForm(option: unknown): Form {
  if (option === 'joined' || option === 'hyphen') return option;
  return Math.random() < 0.6 ? 'joined' : 'hyphen';
}

function buildParts(birth: string, suffix: string, family: string, form: Form): NamePart[] {
  return [
    // Взрослое имя строится из детского, поэтому они перегенерируются вместе.
    { kind: 'birth', label: 'Детское имя', value: capitalize(birth), group: 'name' },
    { kind: 'adult', label: 'Взрослое имя', value: formatAdult(birth, suffix, form), group: 'name' },
    { kind: 'family', label: 'Старое имя', value: family },
  ];
}

function fromExample(ex: BiekanExample, form: Form) {
  const suffix = ex.suffix ?? makeAdultSuffix(ex.birth);
  const family = ex.family ?? makeFamily();
  return { parts: buildParts(ex.birth, suffix, family, form), note: ex.note };
}

export function generateBiekanName(params: GeneratorParams): GeneratedName {
  const form = resolveForm(params.options.form);

  let parts: NamePart[] = [];
  let note: string | undefined;

  for (let attempt = 0; attempt < 50; attempt++) {
    note = undefined;
    const roll = Math.random();

    if (roll < 0.03) {
      const res = fromExample(pick(examples), form);
      parts = res.parts;
      note = res.note;
    } else {
      let birth: string;
      if (roll < 0.065) {
        birth = pick(specialBirthNames);
        note = specialNote;
      } else {
        birth = makeBirth();
      }
      parts = buildParts(birth, makeAdultSuffix(birth), makeFamily(), form);
    }

    if (!parts.some((p) => isForbidden(p.value))) break;
  }

  return {
    id: crypto.randomUUID(),
    gender: 'any',
    gradjeId: 'biekan',
    parts,
    note,
  };
}
