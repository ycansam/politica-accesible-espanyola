import { writeFileSync } from "node:fs";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { chromium } from "playwright-core";
import { packDay } from "../dayFile.ts";
import type { CongresoVote } from "../tallyVote.ts";
import { CongresoSite, Rechazado } from "./congresoSite.ts";
import { reintentar, repartir } from "./parallel.ts";

/** `--desde=AAAAMMDD`: solo los días posteriores de la legislatura actual, con una pestaña y sin prisa. */
const DESDE = process.argv.find((a) => a.startsWith("--desde="))?.slice("--desde=".length);
const LEGISLATURAS = DESDE ? ["XV"] : ["XV", "XIV", "XIII", "XII", "XI", "X"];
const REVISAR_DIAS = 3; // los días más recientes se vuelven a consultar
const PESTANAS = DESDE ? 1 : 3; // en paralelo; no subir: más peticiones, más riesgo de bloqueo

const dir = join(import.meta.dirname, "..", "..", "..", "data", "congreso");
const estadoFile = join(dir, "_dias.txt");

await mkdir(dir, { recursive: true });
const hechos = new Set((await readFile(estadoFile, "utf8").catch(() => "")).split("\n").filter(Boolean));

const guardar = () => writeFileSync(estadoFile, [...hechos].join("\n"));
const sinInsistir = (error: unknown) => error instanceof Rechazado;
let nuevos = 0;

async function descargarDia(site: CongresoSite, { leg, dia }: { leg: string; dia: string }) {
  const rutas = await reintentar(() => site.votaciones(leg, dia), sinInsistir);
  const votos: CongresoVote[] = [];
  for (const ruta of rutas) {
    if (ruta.endsWith(".zip")) {
      await writeFile(join(dir, `Leg${leg}`, `${dia}.zip`), await reintentar(() => site.descargarZip(ruta), sinInsistir));
      continue;
    }
    const texto = await reintentar(() => site.descargar(ruta), sinInsistir);
    votos.push(JSON.parse(texto.replace(/^﻿/, "")) as CongresoVote);
  }
  // Se guarda solo el resumen del día; los originales no se conservan.
  if (votos.length) await writeFile(join(dir, `Leg${leg}`, `${dia}.json`), JSON.stringify(packDay(votos)));
  nuevos += votos.length;
  // Un día sin archivos no se da por hecho: puede publicarlos más tarde.
  if (rutas.length) hechos.add(`${leg}-${dia}`);
  guardar();
  console.log(`${leg} ${dia}: ${rutas.length}`);
}

// Chrome instalado y visible, sin ninguna opción para disimular la automatización.
const browser = await chromium.launch({ channel: "chrome", headless: false });
try {
  const contexto = await browser.newContext();
  const sitios: CongresoSite[] = [];
  for (let i = 0; i < PESTANAS; i++) sitios.push(new CongresoSite(await contexto.newPage(), DESDE ? 3000 : undefined));
  for (const leg of LEGISLATURAS) {
    const dias = (await reintentar(() => sitios[0]!.dias(leg), sinInsistir)).sort().reverse();
    const pendientes = dias.filter((dia) => !DESDE || dia > DESDE).filter((dia, i) => !hechos.has(`${leg}-${dia}`) || (leg === "XV" && i < REVISAR_DIAS));
    console.log(`Legislatura ${leg}: ${dias.length} días, faltan ${pendientes.length}`);
    await mkdir(join(dir, `Leg${leg}`), { recursive: true });
    await repartir(pendientes.map((dia) => ({ leg, dia })), sitios, descargarDia);
  }
  console.log(`Descargadas ${nuevos} votaciones`);
} finally {
  await browser.close();
}
