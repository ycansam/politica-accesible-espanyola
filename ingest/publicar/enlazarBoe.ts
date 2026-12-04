import type { Asunto } from "../../src/shared/services/asuntos.ts";
import { DISOLUCIONES } from "../../src/shared/services/legislaturas.ts";
import type { Norma, Rango } from "../../src/shared/types.ts";

const LEYES: Rango[] = ["Ley", "Ley Orgánica"];
const PLAZO_DIAS = 400; // entre la última votación que vemos y la publicación (Senado incluido)

/** Deja solo el asunto de la ley, para comparar el nombre del Congreso con el del BOE. */
export function nucleo(titulo: string): string {
  return titulo
    .normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/\([^)]*(procedente|antes|corresponde)[^)]*\)/g, " ")
    .replace(/^ley( organica)? \d+\/\d{4}, de \d{1,2} de \p{L}+,?\s*/u, "")
    .replace(/^(proyecto|proposicion)( de reforma)?( de)?( ley organica| ley| la)?( (del|de los) (grupos?|parlamento|asamblea|cortes)[^,]*,)?,?\s*/, "")
    .replace(/\W+/g, " ").trim()
    .replace(/^(organica )?((de|del|por la que se|por el que se|para|sobre|relativa a|la|el) )+/, "");
}

/** Mismas palabras y números significativos, aunque cambien artículos o preposiciones. */
const palabras = (t: string) => [...new Set(t.split(" ").filter((p) => p.length > 3 || /\d/.test(p)))].sort().join(" ");

const dias = (desde: string, hasta: string) => (Date.parse(hasta) - Date.parse(desde)) / 86_400_000;

function leyPublicada(a: Asunto, leyes: { norma: Norma; nucleo: string }[], hasta: number): Norma | undefined {
  const buscado = nucleo(a.oficial);
  if (buscado.length < 6) return undefined;
  const candidatas = leyes.filter(({ norma, nucleo: n }) => {
    const plazo = dias(a.fecha, norma.publicacion);
    const igual = n === buscado || (palabras(buscado).length > 40 && palabras(n) === palabras(buscado)) || (Math.min(n.length, buscado.length) > 60 && (n.startsWith(buscado) || buscado.startsWith(n)));
    return igual && plazo >= 0 && plazo <= hasta;
  });
  return candidatas.length === 1 ? candidatas[0]!.norma : undefined; // ante la duda, ningún enlace
}

const SIN_CERRAR = new Set(["debate", "caducada"]);
const MARGEN_PUBLICACION = 90; // una ley aprobada justo antes de disolver se publica algo después

/** Días que quedaban de legislatura: más allá, un nombre igual ya es otra ley. */
function restoLegislatura(fecha: string): number {
  const fin = DISOLUCIONES.find((d) => d > fecha);
  return fin ? dias(fecha, fin) + MARGEN_PUBLICACION : Infinity;
}

const PUBLICADA = "Aprobada: se publicó en el BOE. Su aprobación final no aparece en las votaciones del Pleno (muchas se cierran en comisión), así que no hay información suficiente sobre quién la apoyó.";

/**
 * Añade el enlace al texto oficial. Los decretos urgentes se identifican por su número; las leyes, por su
 * nombre. Una ley que parecía sin terminar pero está publicada pasa a aprobada; lo rechazado no se toca.
 */
export function enlazarBoe(asuntos: Asunto[], normas: Norma[]): Asunto[] {
  const porId = new Map(normas.map((n) => [n.id, n]));
  const leyes = normas.filter((n) => LEYES.includes(n.rango)).map((norma) => ({ norma, nucleo: nucleo(norma.titulo) }));
  const yaAprobadas = new Set<string>();
  const enlazados = asuntos.map((a) => {
    let norma = a.normaId ? porId.get(a.normaId) : undefined;
    if (!norma && a.clase === "Ley" && a.estado === "adelante") norma = leyPublicada(a, leyes, PLAZO_DIAS);
    if (!norma) return a;
    if (a.clase === "Ley") yaAprobadas.add(norma.id);
    return { ...a, normaId: norma.id, boeUrl: norma.url };
  });
  return enlazados.flatMap((a) => {
    if (a.clase !== "Ley" || !SIN_CERRAR.has(a.estado)) return [a];
    const norma = leyPublicada(a, leyes, restoLegislatura(a.fecha));
    if (!norma) return [a];
    // La misma ley con otro nombre ya consta como aprobada: esta entrada sobra.
    if (yaAprobadas.has(norma.id)) return [];
    yaAprobadas.add(norma.id);
    // La votación que teníamos no fue sobre la ley final: no sirve para decir quién la apoyó.
    return [{ ...a, estado: "adelante" as const, explicacion: PUBLICADA, reparto: null, normaId: norma.id, boeUrl: norma.url }];
  });
}
