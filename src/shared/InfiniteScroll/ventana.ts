export interface Ventana {
  inicio: number;
  fin: number;
}

/** Nuevo inicio al subir: una tanda más, completando el grupo (mes) para no repartirlo en dos veces. */
export function inicioAnterior<T>(items: T[], inicio: number, tanda: number, grupo: (item: T) => string): number {
  let nuevo = Math.max(0, inicio - tanda);
  while (nuevo > 0 && grupo(items[nuevo - 1]!) === grupo(items[nuevo]!)) nuevo--;
  return nuevo;
}
