import type { Plugin } from "vite";

/**
 * Qué puede cargar la web: solo lo suyo. Va en la página porque GitHub Pages no deja enviar cabeceras.
 * Los estilos en línea hacen falta para el ancho de las barras y los colores de los partidos.
 */
const POLITICA = [
  "default-src 'none'",
  "script-src 'self'",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "connect-src 'self'",
  "base-uri 'none'",
  "form-action 'self'",
].join("; ");

/** Solo al compilar: el servidor de desarrollo necesita scripts en línea. */
export const seguridad = (): Plugin => ({
  name: "seguridad",
  apply: "build",
  transformIndexHtml: () => [{ tag: "meta", attrs: { "http-equiv": "Content-Security-Policy", content: POLITICA }, injectTo: "head-prepend" }],
});
