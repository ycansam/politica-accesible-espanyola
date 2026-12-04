import { plano } from "./format.ts";

/** Temas de la vida diaria, detectados por palabras del título (orientativo). */
const REGLAS: [tema: string, palabras: RegExp][] = [
  ["Vivienda", /vivienda|alquiler|arrendamiento|hipotec|urbanis|\bsuelo\b/],
  ["Pensiones", /pension|jubilacion|seguridad social|mutualidad/],
  ["Trabajo", /trabaj|laboral|empleo|salari|autonomos|jornada|funcionari|retribucion/],
  ["Impuestos y dinero", /impuesto|tribut|fiscal|presupuest|financi|banc|hacienda|deuda/],
  ["Sanidad", /salud|sanitar|sanidad|medicament|enfermed|cancer|cribado/],
  ["Educación", /educacion|educativ|universi|docen|escolar|\bbecas?\b/],
  ["Justicia y seguridad", /penal|judicial|justicia|policia|penitenciari|violencia|delito|procesal|seguridad ciudadana/],
  ["Igualdad y derechos", /igualdad|discapacidad|dependencia|mujer|genero|nacionalidad|extranjer|migra|derechos|memoria/],
  ["Transporte", /trafico|transporte|ferroviari|autopista|vehiculo|aere|carretera|movilidad/],
  ["Campo y medio ambiente", /agrari|agricult|ganader|pesca|ambient|climat|energi|\bagua|forestal|animal|incendio/],
  ["Consumo y empresas", /consum|clientela|empresa|comerci|industria|digital|telecomunica/],
];

export const TEMAS = [...REGLAS.map(([tema]) => tema), "Otros"];

export function temaDe(titulo: string): string {
  const texto = plano(titulo);
  return REGLAS.find(([, palabras]) => palabras.test(texto))?.[0] ?? "Otros";
}
