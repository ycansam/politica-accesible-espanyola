/** A quién puede afectar una ley: títulos en la ficha y opciones del filtro. */
interface Explicada { que: string; afecta: { perfil: string; texto: string }[]; soloTitulo?: boolean }

/** Perfiles con los que se clasificó cada explicación. */
export const TITULOS: Record<string, string> = {
  trabajador: "Si trabajas",
  empresa: "Si eres autónomo o tienes una empresa",
  pensionista: "Si cobras una pensión",
  joven: "Si eres joven",
  familia: "Para las familias",
  vivienda: "Si alquilas o tienes vivienda",
  "empleado-publico": "Si trabajas en la Administración",
};

/** Una opción acierta por la clasificación de la ficha (`base`) o por lo que dice su texto (`palabras`). */
interface Opcion { id: string; opcion: string; base?: string; palabras?: RegExp }

export const OPCIONES: readonly Opcion[] = [
  { id: "trabajador", opcion: "Trabajo por cuenta ajena", base: "trabajador" },
  { id: "autonomo", opcion: "Soy autónomo", palabras: /\bpor cuenta propia\b|(?<!comunidad(es)? )(?<!región )\bautónomos\b(?! de )|\btrabajador(es|a)? autónom/i },
  { id: "empresa", opcion: "Tengo una empresa", base: "empresa" },
  { id: "empleado-publico", opcion: "Soy empleado público", base: "empleado-publico" },
  { id: "parado", opcion: "Estoy en paro o en un ERTE", palabras: /\bdesemple|\ben paro\b|\bparados\b|\bERTE\b/i },
  { id: "pensionista", opcion: "Estoy jubilado o cobro pensión", base: "pensionista" },
  { id: "joven", opcion: "Soy joven", base: "joven" },
  { id: "estudiante", opcion: "Estudio", palabras: /\bestudiant|\balumn|\bbecas?\b|\buniversitari|\bmatrícula/i },
  { id: "familia", opcion: "Tengo familia a cargo", base: "familia" },
  { id: "alquiler", opcion: "Vivo de alquiler", palabras: /\balquiler|\barrendat|\binquilin|\bdesahuci|\blanzamientos?\b/i },
  { id: "propietario", opcion: "Tengo o compro vivienda", palabras: /\bhipotec|\bpropietari|\bcompra de vivienda|\bvivienda habitual/i },
  { id: "discapacidad", opcion: "Discapacidad o dependencia", palabras: /\bdiscapacidad|\bdependencia\b|\bpersonas dependientes/i },
  { id: "campo", opcion: "Agricultor, ganadero o pescador", palabras: /\bagricult|\bganader|\bagrari|\bpesquer|\bpescador/i },
  { id: "consumidor", opcion: "Consumidor (compras, bancos, suministros)", palabras: /\bconsumidor|\belectricidad|\bluz y gas|\bbono social|\bpréstamos? al consumo/i },
  { id: "conductor", opcion: "Conductor o transportista", palabras: /\bconductor|\bcarburante|\bgasolina|\bgasóleo|\btransportista|\bpermiso de conducir/i },
];

/** ¿Toca esta ley a alguno de los perfiles elegidos? Las que solo tienen el nombre oficial no cuentan. */
export function afectaA(explicacion: Explicada | undefined, elegidos: readonly string[]): boolean {
  if (!explicacion || explicacion.soloTitulo) return false;
  const todo = [explicacion.que, ...explicacion.afecta.map((a) => a.texto)].join(" ");
  return OPCIONES.some((o) => elegidos.includes(o.id) && (explicacion.afecta.some((a) => a.perfil === o.base) || !!o.palabras?.test(todo)));
}
