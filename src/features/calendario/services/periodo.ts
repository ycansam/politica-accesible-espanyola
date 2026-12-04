import { shiftMonth } from "./calendar.ts";

export type Nivel = "dia" | "mes" | "anio";

/** Lo que comparten las fechas del periodo: "AAAA-MM-DD", "AAAA-MM" o "AAAA". */
export const periodoDe = (fecha: string, nivel: Nivel): string => fecha.slice(0, { dia: 10, mes: 7, anio: 4 }[nivel]);

export function sumarDias(fecha: string, dias: number): string {
  const d = new Date(`${fecha}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + dias);
  return d.toISOString().slice(0, 10);
}

/** La fecha equivalente un día, un mes o un año antes o después. */
export function desplazar(fecha: string, nivel: Nivel, delta: number): string {
  if (nivel === "dia") return sumarDias(fecha, delta);
  const mes = shiftMonth(fecha.slice(0, 7), nivel === "mes" ? delta : delta * 12);
  const ultimo = new Date(Date.UTC(Number(mes.slice(0, 4)), Number(mes.slice(5)), 0)).getUTCDate();
  return `${mes}-${String(Math.min(Number(fecha.slice(8)), ultimo)).padStart(2, "0")}`;
}

/** Los siete días, de lunes a domingo, de la semana de `fecha`. */
export function semanaDe(fecha: string): string[] {
  const lunes = sumarDias(fecha, -((new Date(`${fecha}T00:00:00Z`).getUTCDay() + 6) % 7));
  return Array.from({ length: 7 }, (_, i) => sumarDias(lunes, i));
}
