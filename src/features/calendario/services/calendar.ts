import type { Norma } from "../../../shared/types.ts";

export interface Dia {
  publicadas: Norma[];
  enVigor: Norma[];
  votado: boolean;
}

export function indexByDay(normas: Norma[], diasVotacion: string[]): Map<string, Dia> {
  const days = new Map<string, Dia>();
  const day = (date: string) => {
    let d = days.get(date);
    if (!d) days.set(date, (d = { publicadas: [], enVigor: [], votado: false }));
    return d;
  };
  for (const n of normas) {
    day(n.publicacion).publicadas.push(n);
    if (n.vigencia) day(n.vigencia).enVigor.push(n);
  }
  for (const fecha of diasVotacion) day(fecha).votado = true;
  return days;
}

/** Celdas de un mes "AAAA-MM" empezando en lunes; null = hueco. */
export function monthCells(month: string): (string | null)[] {
  const [year = 0, m = 1] = month.split("-").map(Number);
  const offset = (new Date(Date.UTC(year, m - 1, 1)).getUTCDay() + 6) % 7;
  const length = new Date(Date.UTC(year, m, 0)).getUTCDate();
  return [
    ...Array<null>(offset).fill(null),
    ...Array.from({ length }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`),
  ];
}

export function shiftMonth(month: string, delta: number): string {
  const [year = 0, m = 1] = month.split("-").map(Number);
  return new Date(Date.UTC(year, m - 1 + delta, 1)).toISOString().slice(0, 7);
}
