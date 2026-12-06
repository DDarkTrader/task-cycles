/**
 * 1. Сумма четных чисел в диапазоне (цикл for)
 */
export function rangeSum(start, end) {
    let sum = 0;
    // На случай, если start > end, меняем их местами для корректной работы
    const min = Math.min(start, end);
    const max = Math.max(start, end);

    for (let i = min; i <= max; i++) {
        if (i % 2 === 0) {
            sum += i;
        }
    }
    return sum;
}

/**
 * 2. Количество итераций деления на 2 (цикл while)
 */
export function iterationCount(num) {
    let count = 0;
    let current = num;

    // Условие: пока результат деления больше 0.1
    while (current > 0.1) {
        current = current / 2;
        count++;
    }
    return count;
}

/**
 * 3. Замена каждого третьего символа на "_" (цикл do while)
 */
export function symbolsReplace(str) {
    let result = '';
    let i = 0;

    if (str.length === 0) return result;

    do {
        // Если (индекс + 1) кратен 3 (т.е. это 3-й, 6-й, 9-й символ...), ставим "_"
        if ((i + 1) % 3 === 0) {
            result += '_';
        } else {
            result += str[i];
        }
        i++;
    } while (i < str.length);

    return result;
}
