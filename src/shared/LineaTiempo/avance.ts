import type { Mandato } from "../gobiernos.ts";

const ms = (fecha: string) => Date.parse(fecha);

/**
 * Parte rellena (0–1) de una línea que va de hoy (izquierda) a lo más antiguo (derecha),
 * con un tramo igual por mandato. `mandatos` llega del más nuevo al más antiguo.
 */
export function avance(fecha: string, mandatos: readonly Mandato[], hoy: string): number {
  const i = mandatos.findIndex((m) => m.desde <= fecha);
  if (i < 0) return mandatos.length ? 1 : 0;
  const m = mandatos[i]!;
  const fin = ms(m.hasta ?? hoy);
  const dentro = Math.min(1, Math.max(0, (fin - ms(fecha)) / (fin - ms(m.desde) || 1)));
  return (i + dentro) / mandatos.length;
}
