import type { GrupoVoto, Sentido } from "../types.ts";

export interface Asiento {
  x: number;
  y: number;
}

export interface Escano {
  grupo: string;
  voto: Sentido;
}

const SENTIDOS: Sentido[] = ["si", "abstencion", "noVota", "no"];

/** Orden aproximado de izquierda a derecha; los grupos no listados van al centro. */
const IZQUIERDA_A_DERECHA = ["GEH Bildu", "GIP", "GR", "GER", "GCUP-EC-EM", "GP-EC-EM", "GCUP-EC-GC", "GSUMAR", "GS", "GUPyD", "GC-CiU", "GMx", "GV (EAJ-PNV)", "GJxCAT", "GCs", "GP", "GVOX"];
const posicion = (grupo: string) => {
  const i = IZQUIERDA_A_DERECHA.indexOf(grupo);
  return i < 0 ? IZQUIERDA_A_DERECHA.indexOf("GMx") : i;
};

export const ordenarGrupos = (grupos: GrupoVoto[]): GrupoVoto[] => [...grupos].sort((a, b) => posicion(a.grupo) - posicion(b.grupo));

/** Un escaño por diputado, agrupado por partido. */
export function escanos(grupos: GrupoVoto[]): Escano[] {
  return ordenarGrupos(grupos).flatMap((g) =>
    SENTIDOS.flatMap((voto) => Array.from({ length: g[voto] }, () => ({ grupo: g.grupo, voto }))));
}

/** Reparte `total` asientos en arcos concéntricos y los ordena de izquierda a derecha. */
export function asientos(total: number, filas = 9): Asiento[] {
  const radios = Array.from({ length: filas }, (_, i) => 40 + (i * 60) / (filas - 1));
  const suma = radios.reduce((a, b) => a + b, 0);
  const porFila = radios.map((r) => Math.round((total * r) / suma));
  porFila[filas - 1]! += total - porFila.reduce((a, b) => a + b, 0);
  return radios
    .flatMap((r, f) => Array.from({ length: porFila[f]! }, (_, i) => {
      const angulo = Math.PI - (Math.PI * i) / Math.max(1, porFila[f]! - 1);
      return { angulo, x: r * Math.cos(angulo), y: -r * Math.sin(angulo) };
    }))
    .sort((a, b) => b.angulo - a.angulo)
    .map(({ x, y }) => ({ x, y }));
}
