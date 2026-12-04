export interface Paso { oculta: boolean; y: number }

/** Cerca del principio siempre se ve; los temblores del dedo no cuentan. */
export function ocultarAlBajar(antes: Paso, y: number): Paso {
  if (y < 150) return { oculta: false, y };
  if (Math.abs(y - antes.y) < 24) return antes;
  return { oculta: y > antes.y, y };
}
