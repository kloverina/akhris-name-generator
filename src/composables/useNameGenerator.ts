import { ref } from 'vue';
import { gradjes, findGradje } from '@/generators/registry.ts';
import type { Gender, GeneratedName, NamePart } from '@/generators/types.ts';

/** `'all'` — случайное Градье для каждой карточки. */
export type GradjeFilter = string | 'all';

export interface BatchParams {
    gradjeId: GradjeFilter;
    /** Параметры конкретного Градья; учитываются, только если выбрано одно Градье. */
    options: Record<string, string | boolean>;
    count: number;
}

/** Сколько попыток на одно имя, прежде чем считать, что уникальные кончились. */
const MAX_ATTEMPTS_PER_NAME = 20;

function pick<T>(items: T[]): T {
    return items[Math.floor(Math.random() * items.length)];
}

export function useNameGenerator() {
    const names = ref<GeneratedName[]>([]);
    /** Параметры последней выдачи — чтобы перегенерация части имени их учитывала. */
    let lastParams: BatchParams | undefined;

    function generate(params: BatchParams) {
        lastParams = params;
        const { gradjeId, options, count } = params;
        const single = gradjeId === 'all' ? undefined : findGradje(gradjeId);

        const generateOne = () => {
            const gradje = single ?? pick(gradjes);
            // Выбора пола на странице нет: пол каждой карточки случайный.
            // Генераторы, где имена делятся по полу (Таверия), по-прежнему его учитывают.
            return gradje.generate({
                gender: pick<Gender>(['male', 'female']),
                options: single ? options : (gradje.mixedOptions ?? {}),
            });
        };

        // Имена в одной выдаче не повторяются. Если словарь мал и уникальные
        // имена кончились — выдаём меньше карточек, а не дубли.
        const seen = new Set<string>();
        const batch: GeneratedName[] = [];

        for (let attempt = 0; batch.length < count && attempt < count * MAX_ATTEMPTS_PER_NAME; attempt++) {
            const name = generateOne();
            const key = `${name.gradjeId}:${name.parts.map((part) => part.value).join(' ')}`;

            if (!seen.has(key)) {
                seen.add(key);
                batch.push(name);
            }
        }

        names.value = batch;
    }

    /**
     * Перегенерировать часть имени, оставив остальные.
     * Берём новое имя того же Градья и пола и переносим из него только эту часть —
     * вместе со связанными с ней частями той же группы. Если часть у имени одна,
     * карточка просто меняется целиком.
     * Заметка карточки относится к первой части, поэтому меняется вместе с ней.
     */
    function regeneratePart(id: string, partIndex: number) {
        const index = names.value.findIndex((item) => item.id === id);
        const current = names.value[index];
        const gradje = current && findGradje(current.gradjeId);
        if (!gradje) return;

        const options = lastParams?.gradjeId === gradje.id ? lastParams.options : (gradje.mixedOptions ?? {});
        const gender: Gender = current.gender === 'any' ? pick<Gender>(['male', 'female']) : current.gender;
        const group = current.parts[partIndex].group;
        const affected = current.parts
            .map((_, i) => i)
            .filter((i) => i === partIndex || (group !== undefined && current.parts[i].group === group));

        for (let attempt = 0; attempt < MAX_ATTEMPTS_PER_NAME; attempt++) {
            const fresh = gradje.generate({ gender, options });
            const replacements = new Map<number, NamePart>();
            for (const i of affected) {
                const part = fresh.parts.find((item) => item.kind === current.parts[i].kind);
                if (part) replacements.set(i, part);
            }
            if (replacements.size !== affected.length) continue;
            if (affected.every((i) => replacements.get(i)?.value === current.parts[i].value)) continue;

            names.value[index] = {
                ...current,
                parts: current.parts.map((item, i) => replacements.get(i) ?? item),
                note: affected.includes(0) ? fresh.note : current.note,
            };
            return;
        }
    }

    return { names, generate, regeneratePart };
}
