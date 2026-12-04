import type { Page } from "playwright-core";

const BASE = "https://www.congreso.es";
const LISTADO = `${BASE}/es/opendata/votaciones?p_p_id=votaciones&p_p_lifecycle=0&p_p_state=normal&p_p_mode=view`;
const PAUSA_MS = 600; // cortesía con el servidor

/** Se lanza cuando el sitio rechaza al navegador: hay que parar, no sortearlo. */
export class Rechazado extends Error {}

export class CongresoSite {
  readonly #page: Page;
  readonly #pausa: number;
  constructor(page: Page, pausa = PAUSA_MS) {
    this.#page = page;
    this.#pausa = pausa;
  }

  async #open(url: string): Promise<string> {
    await this.#page.waitForTimeout(this.#pausa);
    const res = await this.#page.goto(url, { waitUntil: "domcontentloaded", timeout: 60_000 });
    if (!res || res.status() === 403 || res.status() === 429) throw new Rechazado(`El Congreso rechazó la petición (${res?.status()})`);
    if (!res.ok()) throw new Error(`HTTP ${res.status()}`);
    return this.#page.content();
  }

  /** Días AAAAMMDD con votaciones de una legislatura. */
  async dias(legislatura: string): Promise<string[]> {
    const html = await this.#open(`${LISTADO}&targetLegislatura=${legislatura}`);
    const lista = html.match(/diasVotaciones\s*=\s*\[([^\]]*)\]/)?.[1];
    if (lista === undefined) throw new Error("La página ya no publica la lista de días");
    return lista.match(/\d{8}/g) ?? [];
  }

  /** Rutas de los JSON de votación de un día; si ese día solo publica el ZIP, la del ZIP. */
  async votaciones(legislatura: string, dia: string): Promise<string[]> {
    const fecha = `${dia.slice(6)}/${dia.slice(4, 6)}/${dia.slice(0, 4)}`;
    const html = await this.#open(`${LISTADO}&targetLegislatura=${legislatura}&targetDate=${encodeURIComponent(fecha)}`);
    const rutas = [...new Set(html.match(/\/webpublica\/opendata\/votaciones\/[^"'\s?]+\.(json|zip)/g) ?? [])].filter((r) => r.includes(`/${dia}/`));
    const sueltos = rutas.filter((r) => r.endsWith(".json"));
    return sueltos.length ? sueltos : rutas.filter((r) => r.endsWith(".zip"));
  }

  async descargarZip(ruta: string): Promise<Buffer> {
    await this.#page.waitForTimeout(this.#pausa / 2);
    const res = await this.#page.evaluate(async (url) => {
      const r = await fetch(url);
      let binario = "";
      for (const byte of new Uint8Array(await r.arrayBuffer())) binario += String.fromCharCode(byte);
      return { status: r.status, base64: btoa(binario) };
    }, BASE + ruta);
    if (res.status === 403 || res.status === 429) throw new Rechazado(`El Congreso rechazó la descarga (${res.status})`);
    if (res.status !== 200) throw new Error(`HTTP ${res.status} en ${ruta}`);
    return Buffer.from(res.base64, "base64");
  }

  async descargar(ruta: string): Promise<string> {
    await this.#page.waitForTimeout(this.#pausa / 2);
    const res = await this.#page.evaluate(async (url) => {
      const r = await fetch(url);
      return { status: r.status, text: await r.text() };
    }, BASE + ruta);
    if (res.status === 403 || res.status === 429) throw new Rechazado(`El Congreso rechazó la descarga (${res.status})`);
    if (res.status !== 200) throw new Error(`HTTP ${res.status} en ${ruta}`);
    return res.text;
  }
}
