/**
 * Словари Таверии: примеры из rules.md и звуки для генерации традиционного стиля.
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

/*
 * Звуки традиционного стиля (Тверья). Веса — относительная частота выбора.
 * Основа — «щёлкающие» П, К, Т, Ц; М не встречается, В — редко.
 */

export type Weighted = readonly [string, number][];

/** Начало имени. Пустая строка — имя начинается с гласной (Укт, Атка, Эпка). */
export const tradInitialOnsets: Weighted = [
    ['т', 4],
    ['к', 3],
    ['п', 2],
    ['с', 2],
    ['ц', 1.5],
    ['д', 0.7],
    ['ш', 0.7],
    ['б', 0.4],
    ['в', 0.4],
    ['кп', 1],
    ['кт', 0.7],
    ['кн', 0.6],
    ['ст', 0.7],
    ['сп', 0.6],
    ['сн', 0.4],
    ['тв', 0.4],
    ['шп', 0.3],
    ['', 1.2],
];

/** Гласные, с которых может начинаться имя. */
export const tradInitialVowels: Weighted = [
    ['у', 2],
    ['а', 2],
    ['э', 1.5],
];

/** Начало следующих слогов. */
export const tradMedialOnsets: Weighted = [
    ['т', 4],
    ['к', 4],
    ['п', 3],
    ['ц', 1],
    ['с', 0.8],
    ['д', 0.5],
    ['н', 0.4],
    ['в', 0.3],
];

export const tradVowels: Weighted = [
    ['а', 6],
    ['о', 4],
    ['у', 1.5],
    ['е', 1.5],
    ['э', 0.3],
    ['и', 0.3],
];

/** Закрытие слога внутри имени: Пац-па-ток, Ви-так-пак, Цас-тап-ке-ток. */
export const tradMedialCodas: Weighted = [
    ['', 5],
    ['к', 1.5],
    ['т', 1.5],
    ['п', 1.2],
    ['ц', 0.5],
    ['с', 0.4],
];

/** Конец мужского имени — всегда согласная, чаще «щелчок» К или Т. */
export const tradMaleCodas: Weighted = [
    ['к', 6],
    ['т', 4],
    ['п', 2],
    ['ц', 1],
    ['кт', 0.8],
    ['тк', 0.7],
    ['дк', 0.4],
    ['пс', 0.3],
];

/** Согласная перед конечной «а» в женском имени: Топ-ка, Спак-та, Кна-па, Ту-ца. */
export const tradFemaleOnsets: Weighted = [
    ['к', 5],
    ['т', 2],
    ['п', 2],
    ['ц', 1],
    ['д', 1],
];

/** Слогов в основе имени (для женских — без последнего слога на -а). */
export const tradMaleSyllables: Weighted = [
    ['1', 2.5],
    ['2', 5],
    ['3', 2.5],
    ['4', 0.5],
];

export const tradFemaleSyllables: Weighted = [
    ['1', 6],
    ['2', 2],
];

/** Доля женских имён, оканчивающихся на согласную (Павкац, Ктек). */
export const tradFemaleConsonantEnding = 0.08;

/** Сочетания, которые не должны появляться в именах. */
export const forbiddenFragments = [
    'кака',
    'попа',
    'пук',
    'сук',
    'срак',
    'сопл',
    'пис',
    'жоп',
    'сосок',
    'дура',
    'тупо',
    'капут',
    'пипи',
    'сака',
    'цыц',
];

/** Имена, совпадающие с обычными словами, — целиком не годятся. */
export const forbiddenNames = [
    'кот', 'как', 'так', 'тот', 'пот', 'поп', 'суп', 'сок', 'ток', 'кок', 'топ', 'сап', 'кап',
    'пак', 'кат', 'док', 'тук', 'стук', 'пук', 'сука', 'тапка', 'попка', 'кепка', 'пата', 'тата',
    'кака', 'папа', 'тётка', 'сосед', 'коса', 'коза', 'капка', 'пока', 'сода', 'сопка', 'тоска',
    'папка', 'паста', 'стопа', 'бока', 'тока', 'капа', 'тапа', 'вата', 'пакт', 'такт', 'сапка',
];
