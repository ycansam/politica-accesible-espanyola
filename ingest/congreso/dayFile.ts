import type { CongresoVote } from "./tallyVote.ts";

/**
 * Resumen compacto de un día: cada diputado aparece una vez y cada votación guarda
 * una cadena con un carácter por diputado (posición en `diputados`).
 */
export interface DayFile {
  diputados: [nombre: string, grupo: string][];
  votaciones: { informacion: CongresoVote["informacion"]; totales: CongresoVote["totales"]; votos: string }[];
}

const CODIGOS: Record<string, string> = { "Sí": "S", "No": "N", "Abstención": "A", "No vota": "V" };
const VOTOS = Object.fromEntries(Object.entries(CODIGOS).map(([voto, codigo]) => [codigo, voto]));
const AUSENTE = ".";

export function packDay(votes: CongresoVote[]): DayFile {
  const diputados: DayFile["diputados"] = [];
  const indices = new Map<string, number>();
  const filas = votes.map(({ informacion, totales, votaciones = [] }) => {
    const codigos: string[] = [];
    for (const { diputado = "", grupo = "Sin grupo", voto = "" } of votaciones) {
      const clave = `${diputado}|${grupo}`;
      let i = indices.get(clave);
      if (i === undefined) {
        // El nombre solo sirve para distinguir escaños mientras se empaqueta: no se guarda.
        i = diputados.push(["", grupo]) - 1;
        indices.set(clave, i);
      }
      codigos[i] = CODIGOS[voto] ?? "V";
    }
    return { informacion, totales, votos: Array.from(codigos, (c) => c ?? AUSENTE).join("") };
  });
  return { diputados, votaciones: filas };
}

export function unpackDay({ diputados, votaciones }: DayFile): CongresoVote[] {
  return votaciones.map(({ informacion, totales, votos }) => ({
    informacion,
    totales,
    votaciones: [...votos].flatMap((codigo, i) => {
      if (codigo === AUSENTE) return [];
      const [diputado, grupo] = diputados[i]!;
      return [{ diputado, grupo, voto: VOTOS[codigo]! }];
    }),
  }));
}
