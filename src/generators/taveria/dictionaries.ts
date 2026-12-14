/**
 * Словари Таверии. Данные перенесены из rules.md.
 */
import type { Gender } from '../types.ts';

export type StyleId = 'traditional' | 'modern';

export interface Style {
    id: StyleId;
    label: string;
    hint: string;
    /** Подпись в карточке имени. */
    note: string;
}

export const styles: Style[] = [
    { id: 'traditional', label: 'Традиционный', hint: 'Тверья, простоязычье', note: 'Традиционное имя (Тверья)' },
    { id: 'modern', label: 'Новый', hint: 'Таверия, без подражания Ивагруме', note: 'Имя нового стиля (Таверия)' },
];

export interface NameExample {
    value: string;
    gender: Gender;
}

export const examples: Record<StyleId, NameExample[]> = {
    traditional: [
        { value: 'Тводк', gender: 'male' },
        { value: 'Снадк', gender: 'male' },
        { value: 'Шпат', gender: 'male' },
        { value: 'Кнодптос', gender: 'male' },
        { value: 'Шотьек', gender: 'male' },
        /** Старый вариант имени Эдвин — по народному имени столицы. */
        { value: 'Этверьн', gender: 'male' },
        { value: 'Воипья', gender: 'female' },
        { value: 'Сетвока', gender: 'female' },
        { value: 'Кпут', gender: 'male' },
        { value: 'Пацпаток', gender: 'male' },
        { value: 'Витакпак', gender: 'male' },
        { value: 'Цепак', gender: 'male' },
        { value: 'Спакта', gender: 'female' },
        { value: 'Какт', gender: 'male' },
        { value: 'Кпак', gender: 'male' },
        { value: 'Цастапкеток', gender: 'male' },
        { value: 'Укт', gender: 'male' },
        { value: 'Укта', gender: 'female' },
        { value: 'Топс', gender: 'male' },
        { value: 'Ктупатак', gender: 'male' },
        { value: 'Павкац', gender: 'female' },
        { value: 'Шэт', gender: 'male' },
        { value: 'Дап', gender: 'male' },
        { value: 'Котопкат', gender: 'male' },
        { value: 'Пада', gender: 'female' },
        { value: 'Такап', gender: 'male' },
        { value: 'Тат', gender: 'male' },
        { value: 'Тотк', gender: 'male' },
        { value: 'Соток', gender: 'male' },
        { value: 'Атка', gender: 'female' },
        { value: 'Стук', gender: 'male' },
        { value: 'Татпак', gender: 'male' },
        { value: 'Кепет', gender: 'male' },
        { value: 'Туца', gender: 'female' },
        { value: 'Эпка', gender: 'female' },
        { value: 'Цакцоп', gender: 'male' },
        { value: 'Ктек', gender: 'female' },
        { value: 'Бопка', gender: 'female' },
        { value: 'Кнапа', gender: 'female' },
        { value: 'Топка', gender: 'female' },
    ],
    modern: [
        { value: 'Эдвин', gender: 'male' },
        { value: 'Рерита', gender: 'female' },
        { value: 'Шехьят', gender: 'female' },
        { value: 'Сапко', gender: 'female' },
        { value: 'Фитик', gender: 'male' },
        { value: 'Ворофлин', gender: 'female' },
        { value: 'Воиесфи', gender: 'male' },
        { value: 'Фаршафан', gender: 'female' },
        { value: 'Хедвик', gender: 'male' },
        { value: 'Эдойк', gender: 'male' },
    ],
};
