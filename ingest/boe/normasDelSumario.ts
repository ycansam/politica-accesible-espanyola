import type { Norma, Rango } from "../../src/shared/types.ts";

/** Solo normas del Estado con rango de ley; los reales decretos corrientes no se completan desde aquí. */
const RANGO_LEY = /^(Ley Orgánica|Ley|Real Decreto[- ]ley|Real Decreto Legislativo) (\d+\/\d{4}), de (\d{1,2}) de (\p{L}+)\s*,/u;
const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

interface Item {
  identificador?: string;
  titulo?: string;
  url_html?: string;
  nombre?: string;
}

function norma({ identificador, titulo, url_html }: Item, departamento: string, publicacion: string): Norma | null {
  const m = titulo?.match(RANGO_LEY);
  if (!identificador || !titulo || !m) return null;
  const rango = m[1]!.replace(/Decreto ley/, "Decreto-ley") as Rango;
  // Las leyes autonómicas se titulan igual: solo valen las de Jefatura del Estado.
  if (rango !== "Real Decreto Legislativo" && !/JEFATURA DEL ESTADO/i.test(departamento)) return null;
  const [numero, mes] = [m[2]!, MESES.indexOf(m[4]!.toLowerCase())];
  const disposicion = mes < 0 ? publicacion : `${numero.split("/")[1]}-${String(mes + 1).padStart(2, "0")}-${m[3]!.padStart(2, "0")}`;
  return { id: identificador, rango, titulo, numero, disposicion, publicacion, vigencia: null, url: url_html ?? `https://www.boe.es/diario_boe/txt.php?id=${identificador}` };
}

/** Recorre el sumario de un día recordando de qué departamento cuelga cada anuncio. */
export function normasDelSumario(sumario: unknown, publicacion: string): Norma[] {
  const salida = new Map<string, Norma>();
  const recorrer = (nodo: unknown, departamento: string): void => {
    if (!nodo || typeof nodo !== "object") return;
    for (const [clave, hijo] of Object.entries(nodo)) {
      if (clave === "departamento") for (const d of [hijo].flat()) recorrer(d, (d as Item).nombre ?? "");
      else recorrer(hijo, departamento);
    }
    const hallada = norma(nodo as Item, departamento, publicacion);
    if (hallada) salida.set(hallada.id, hallada);
  };
  recorrer(sumario, "");
  return [...salida.values()];
}
