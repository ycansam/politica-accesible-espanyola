/** Dónde se publica la web; las direcciones para buscadores y redes tienen que ser completas. */
export const SITIO = "https://politicaaae.github.io";

export interface Pagina {
  /** Sin barra inicial: «congreso», «leyes/BOE-A-2024-1». Vacía es la portada. */
  ruta: string;
  titulo: string;
  descripcion: string;
}

const ENTIDADES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" };
export const escapar = (texto: string): string => texto.replace(/[&<>"]/g, (c) => ENTIDADES[c]!);

/** Corta por una palabra entera; los buscadores no enseñan más. */
export function recortar(texto: string, maximo = 200): string {
  const limpio = texto.replace(/\s+/g, " ").trim();
  return limpio.length <= maximo ? limpio : `${limpio.slice(0, limpio.lastIndexOf(" ", maximo - 1))}…`;
}

export const direccionDe = (ruta: string): string => `${SITIO}/${ruta}`;

/** Cambia algo que tiene que estar una sola vez: si falta, la plantilla ha cambiado y es mejor no compilar. */
function cambiar(html: string, patron: RegExp, valor: string): string {
  if (!patron.test(html)) throw new Error(`La plantilla no tiene ${patron}`);
  return html.replace(patron, () => valor);
}

/** La misma web, con el título, la descripción y el texto sin JavaScript de una página concreta. */
export function ponerPagina(plantilla: string, { ruta, titulo, descripcion }: Pagina): string {
  const t = escapar(`${titulo} · PoliticAAAE`);
  const d = escapar(recortar(descripcion));
  const url = escapar(direccionDe(ruta));
  let html = cambiar(plantilla, /<title>[^<]*<\/title>/, `<title>${t}</title>`);
  html = cambiar(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${d}" />`);
  html = cambiar(html, /<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${t}" />`);
  html = cambiar(html, /<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${d}" />`);
  html = cambiar(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${url}" />`);
  html = cambiar(html, /<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${url}" />`);
  html = cambiar(html, /<h1>[^<]*<\/h1>\s*<p>[^<]*<\/p>/, `<h1>${escapar(titulo)}</h1>\n        <p>${escapar(descripcion)}</p>`);
  return html;
}

export function sitemap(rutas: { ruta: string; fecha?: string }[]): string {
  const filas = rutas.map(({ ruta, fecha }) => `  <url><loc>${escapar(direccionDe(ruta))}</loc>${fecha ? `<lastmod>${fecha}</lastmod>` : ""}</url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${filas.join("\n")}\n</urlset>\n`;
}
