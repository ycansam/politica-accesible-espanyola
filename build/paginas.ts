import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import type { Plugin } from "vite";
import { explicacionDe } from "../src/shared/AsuntoCard/AsuntoDialogo/ComoMeAfecta/perfiles.ts";
import type { Asunto } from "../src/shared/services/asuntos.ts";
import { codigoDe, ponerCodigos } from "../src/shared/services/codigos.ts";
import { rutaDeFicha } from "../src/shared/services/enlaces.ts";
import { fechaLarga } from "../src/shared/services/format.ts";
import { tituloDeNorma } from "../src/shared/services/lenguaje.ts";
import type { Norma } from "../src/shared/types.ts";
import { ponerPagina, sitemap, type Pagina } from "./pagina.ts";

const SECCIONES: Pagina[] = [
  { ruta: "congreso", titulo: "Votaciones del Congreso", descripcion: "Leyes y decretos que han pasado por el Congreso de los Diputados: cuáles salieron adelante, cuáles no y qué votó cada partido." },
  { ruta: "leyes", titulo: "Leyes aprobadas", descripcion: "Leyes y decretos publicados en el BOE, con título en lenguaje sencillo y enlace al texto oficial." },
  { ruta: "calendario", titulo: "Calendario de leyes", descripcion: "Qué leyes y decretos se aprobaron cada día, cada mes y cada año." },
  { ruta: "gobiernos", titulo: "Gobiernos", descripcion: "Qué leyes sacó adelante cada Gobierno y qué partidos las apoyaron o las rechazaron." },
  { ruta: "glosario", titulo: "Glosario", descripcion: "Las palabras de las leyes y del Congreso, explicadas en sencillo." },
  { ruta: "legal", titulo: "Aviso legal y privacidad", descripcion: "Qué es PoliticAAAE, de dónde salen los datos y qué pasa con tu privacidad." },
];

/** Los reales decretos son miles y casi nadie los busca aquí: siguen abriéndose, sin página propia. */
const CON_PAGINA: readonly Norma["rango"][] = ["Constitución", "Ley Orgánica", "Ley", "Real Decreto-ley", "Real Decreto Legislativo"];

const leer = async <T>(...partes: string[]): Promise<T> => JSON.parse(await readFile(join(...partes), "utf8")) as T;

/** Varias a la vez, pero no miles: el sistema limita los ficheros abiertos. */
async function escribirTodas(ficheros: [string, string][]): Promise<void> {
  for (const carpeta of new Set(ficheros.map(([f]) => dirname(f)))) await mkdir(carpeta, { recursive: true });
  for (let i = 0; i < ficheros.length; i += 64) await Promise.all(ficheros.slice(i, i + 64).map(([f, html]) => writeFile(f, html)));
}

/**
 * GitHub Pages solo sirve ficheros: cada sección y cada ley tienen el suyo, para que respondan bien y se vean con su
 * título al compartirlas y en los buscadores. Lo demás lo resuelve 404.html, que es la misma web.
 */
export function paginas(): Plugin {
  let raiz = "", salida = "", datos = "";
  return {
    name: "paginas",
    apply: "build",
    configResolved(c) { raiz = c.root; salida = join(c.root, c.build.outDir); datos = join(c.publicDir, "data"); },
    async closeBundle() {
      const plantilla = await readFile(join(salida, "index.html"), "utf8");
      await copyFile(join(salida, "index.html"), join(salida, "404.html"));
      const carpeta = (p: Pagina): [string, string] => [join(salida, p.ruta, "index.html"), ponerPagina(plantilla, { ...p, ruta: `${p.ruta}/` })];
      const fichas: { pagina: Pagina; fecha: string }[] = [];
      try {
        const asuntos = ponerCodigos(await leer<Asunto[]>(datos, "asuntos.json"));
        const normas = await leer<Norma[]>(datos, "normas.json");
        const explicaciones = await leer<Record<string, { que: string }>>(raiz, "src/shared/AsuntoCard/AsuntoDialogo/ComoMeAfecta/explicaciones.json");
        for (const a of asuntos) fichas.push({ fecha: a.fecha, pagina: { ruta: rutaDeFicha("ley", codigoDe(a)), titulo: a.titulo, descripcion: explicacionDe(explicaciones, a.id)?.que || a.explicacion } });
        for (const n of normas) if (CON_PAGINA.includes(n.rango)) fichas.push({ fecha: n.publicacion, pagina: { ruta: rutaDeFicha("norma", n.id), titulo: tituloDeNorma(n), descripcion: `${n.titulo} Publicada en el BOE el ${fechaLarga(n.publicacion)}.` } });
      } catch (e) {
        if ((e as NodeJS.ErrnoException).code !== "ENOENT") throw e;
        this.warn("Sin datos en public/data: no se crean las páginas de cada ley. Ejecuta «npm run update».");
      }
      await escribirTodas([...SECCIONES.map(carpeta), ...fichas.map(({ pagina }): [string, string] => [join(salida, `${pagina.ruta}.html`), ponerPagina(plantilla, pagina)])]);
      await writeFile(join(salida, "sitemap.xml"), sitemap([{ ruta: "" }, ...SECCIONES.map((s) => ({ ruta: `${s.ruta}/` })), ...fichas.map(({ pagina, fecha }) => ({ ruta: pagina.ruta, fecha }))]));
    },
  };
}
