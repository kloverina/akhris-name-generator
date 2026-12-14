import type { GradjeConfig } from '../types.ts';
import { forms } from './dictionaries.ts';
import { generateBiekanName } from './generator.ts';

export const biekanGradje: GradjeConfig = {
  id: 'biekan',
  name: 'Биекан',
  description:
    'Островное градье Биест. Детское имя из 2–3 букв, взрослое — с добавленным слогом, старое имя повторяет имя близкого или места и оканчивается на -сте, -ате, -про или -сва.',
  hasMeanings: false,
  options: [
    {
      id: 'form',
      label: 'Написание',
      type: 'select',
      defaultValue: 'any',
      options: [
        { value: 'any', label: 'Любое' },
        ...forms.map((f) => ({ value: f.id, label: f.label, hint: f.hint })),
      ],
    },
  ],
  generate: generateBiekanName,
};
