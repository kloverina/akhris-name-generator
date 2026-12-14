import type { GradjeConfig } from '../types.ts';
import { generateNarlatvanName } from './generator.ts';

export const narlatvanGradje: GradjeConfig = {
  id: 'narlatvan',
  name: 'Нарлатван',
  description:
    'Мягкие короткие имена до 6 букв, чаще всего из 3–4. Много «Л» и «Я», никаких глухих согласных. Фамилии не распространены.',
  hasMeanings: false,
  options: [],
  generate: generateNarlatvanName,
};
