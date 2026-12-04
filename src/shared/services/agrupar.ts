export interface Grupo<T> {
  clave: string;
  items: T[];
}

/** Agrupa conservando el orden de aparición. */
export function agrupar<T>(items: T[], clave: (item: T) => string): Grupo<T>[] {
  return [...Map.groupBy(items, clave)].map(([k, lista]) => ({ clave: k, items: lista }));
}

export function contar<T>(items: T[], clave: (item: T) => string): Map<string, number> {
  const total = new Map<string, number>();
  for (const item of items) total.set(clave(item), (total.get(clave(item)) ?? 0) + 1);
  return total;
}
