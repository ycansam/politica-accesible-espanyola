interface Grupo {
  nombre: string;
  color: string;
}

/** Códigos de grupo parlamentario tal como los publica el Congreso. */
const GRUPOS: Record<string, Grupo> = {
  GP: { nombre: "Partido Popular", color: "#1d84ce" },
  GS: { nombre: "PSOE", color: "#e0202a" },
  GVOX: { nombre: "Vox", color: "#5aa832" },
  GSUMAR: { nombre: "Sumar", color: "#e5457f" },
  GR: { nombre: "Esquerra Republicana", color: "#e8a200" },
  GJxCAT: { nombre: "Junts", color: "#16a5a0" },
  "GEH Bildu": { nombre: "EH Bildu", color: "#7ab51d" },
  "GV (EAJ-PNV)": { nombre: "PNV", color: "#2c7a3f" },
  "GCUP-EC-GC": { nombre: "Unidas Podemos", color: "#6b2c91" },
  "GCUP-EC-EM": { nombre: "Unidas Podemos", color: "#6b2c91" },
  "GP-EC-EM": { nombre: "Unidas Podemos", color: "#6b2c91" },
  GER: { nombre: "Esquerra Republicana", color: "#e8a200" },
  "GC-DL": { nombre: "Democràcia i Llibertat", color: "#16a5a0" },
  "GC-CiU": { nombre: "CiU", color: "#1b3a8a" },
  GIP: { nombre: "Izquierda Plural", color: "#b5172b" },
  GUPyD: { nombre: "UPyD", color: "#d6127f" },
  GPlu: { nombre: "Grupo Plural", color: "#b0832b" },
  "": { nombre: "Sin grupo", color: "#8a8f99" },
  GCs: { nombre: "Ciudadanos", color: "#f2701d" },
  GMx: { nombre: "Grupo Mixto", color: "#8a8f99" },
};

export const grupoDe = (codigo: string): Grupo => GRUPOS[codigo] ?? { nombre: codigo, color: "#8a8f99" };

/** Color de un partido a partir de su nombre público. */
export const colorDePartido = (nombre: string): string => Object.values(GRUPOS).find((g) => g.nombre === nombre)?.color ?? "#8a8f99";
