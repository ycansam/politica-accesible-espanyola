export interface Gobierno {
  id: string;
  presidente: string;
  partido: string;
  desde: string;
  color: string;
}

/** Orden cronológico; cada gobierno acaba donde empieza el siguiente. */
export const GOBIERNOS: readonly Gobierno[] = [
  { id: "anteriores", presidente: "Anteriores a 1976", partido: "—", desde: "0000-01-01", color: "#8a8f99" },
  { id: "suarez", presidente: "Adolfo Suárez", partido: "UCD", desde: "1976-07-05", color: "#3f8f3a" },
  { id: "calvo-sotelo", presidente: "Leopoldo Calvo-Sotelo", partido: "UCD", desde: "1981-02-26", color: "#3f8f3a" },
  { id: "gonzalez", presidente: "Felipe González", partido: "PSOE", desde: "1982-12-02", color: "#e0202a" },
  { id: "aznar", presidente: "José María Aznar", partido: "PP", desde: "1996-05-05", color: "#1d84ce" },
  { id: "zapatero", presidente: "José Luis Rodríguez Zapatero", partido: "PSOE", desde: "2004-04-17", color: "#e0202a" },
  { id: "rajoy", presidente: "Mariano Rajoy", partido: "PP", desde: "2011-12-21", color: "#1d84ce" },
  { id: "sanchez", presidente: "Pedro Sánchez", partido: "PSOE", desde: "2018-06-02", color: "#e0202a" },
];

export function gobiernoDe(fecha: string): Gobierno {
  return GOBIERNOS.findLast((g) => g.desde <= fecha) ?? GOBIERNOS[0]!;
}

/** Fecha en que empieza el siguiente gobierno; null para el actual. */
export function hasta(gobierno: Gobierno): string | null {
  return GOBIERNOS[GOBIERNOS.findIndex((g) => g.id === gobierno.id) + 1]?.desde ?? null;
}

/** Fechas en que un mismo presidente volvió a formar gobierno tras unas elecciones. */
const RENOVACIONES: Record<string, string[]> = {
  suarez: ["1979-04-02"],
  gonzalez: ["1986-07-24", "1989-12-05", "1993-07-09"],
  aznar: ["2000-04-27"],
  zapatero: ["2008-04-12"],
  rajoy: ["2016-10-31"],
  sanchez: ["2020-01-08", "2023-11-17"],
};

/** Un mandato va desde que se forma un gobierno hasta que se forma el siguiente. */
export interface Mandato {
  id: string;
  gobierno: Gobierno;
  desde: string;
  /** null: sigue en marcha. */
  hasta: string | null;
  /** Cómo llegó a formarse, en lenguaje llano. */
  motivo: string;
}

const MOTIVOS: Record<string, string> = {
  "anteriores-0000": "Normas de antes de 1976 que siguen recogidas en el BOE.",
  "suarez-1976": "Nombrado por el Rey, antes de las primeras elecciones.",
  "suarez-1979": "Siguió tras ganar las elecciones de marzo de 1979.",
  "calvo-sotelo-1981": "Sustituyó a Suárez cuando este dimitió, sin elecciones.",
  "gonzalez-1982": "Ganó las elecciones de octubre de 1982.",
  "gonzalez-1986": "Repitió tras las elecciones de junio de 1986.",
  "gonzalez-1989": "Repitió tras las elecciones de octubre de 1989.",
  "gonzalez-1993": "Repitió tras las elecciones de junio de 1993.",
  "aznar-1996": "Gobernó tras las elecciones de marzo de 1996.",
  "aznar-2000": "Repitió tras las elecciones de marzo de 2000.",
  "zapatero-2004": "Gobernó tras las elecciones de marzo de 2004.",
  "zapatero-2008": "Repitió tras las elecciones de marzo de 2008.",
  "rajoy-2011": "Gobernó tras las elecciones de noviembre de 2011.",
  "rajoy-2016": "Repitió tras las elecciones de junio de 2016.",
  "sanchez-2018": "Ganó una moción de censura contra Rajoy, sin elecciones.",
  "sanchez-2020": "Volvió a formar gobierno tras las elecciones de noviembre de 2019.",
  "sanchez-2023": "Volvió a formar gobierno tras las elecciones de julio de 2023.",
};

/** En orden cronológico. */
export const MANDATOS: readonly Mandato[] = GOBIERNOS
  .flatMap((gobierno) => [gobierno.desde, ...(RENOVACIONES[gobierno.id] ?? [])].map((desde) => ({ gobierno, desde })))
  .map((m, i, todos) => {
    const id = `${m.gobierno.id}-${m.desde.slice(0, 4)}`;
    return { ...m, id, hasta: todos[i + 1]?.desde ?? null, motivo: MOTIVOS[id] ?? "" };
  });

export function mandatoDe(fecha: string): Mandato {
  return MANDATOS.findLast((m) => m.desde <= fecha) ?? MANDATOS[0]!;
}

/** Mandatos que aparecen en esas fechas, del más nuevo al más antiguo. */
export function mandatosCon(fechas: string[]): Mandato[] {
  const ids = new Set(fechas.map((f) => mandatoDe(f).id));
  return MANDATOS.filter((m) => ids.has(m.id)).reverse();
}

/** ¿La fecha es de ese mandato o de uno anterior? Sin mandato elegido, vale todo. */
export function desdeMandato(fecha: string, id: string): boolean {
  const fin = MANDATOS.find((m) => m.id === id)?.hasta;
  return !fin || fecha < fin;
}
