/** Cuánto se aprobó, en cuatro tramos con un color cada uno: 0 es nada. */
export const intensidad = (n: number): 0 | 1 | 2 | 3 | 4 => (n === 0 ? 0 : n === 1 ? 1 : n <= 3 ? 2 : n <= 6 ? 3 : 4);
