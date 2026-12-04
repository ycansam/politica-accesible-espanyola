import { join } from "node:path";

const raiz = join(import.meta.dirname, "..", "..");

/** Carpeta de trabajo (se puede indicar otra como primer argumento) y archivos fijos. */
export const trabajo = process.argv[2] ?? join(raiz, "data", "explicaciones");
export const asuntosPublicados = join(raiz, "public", "data", "asuntos.json");
export const explicaciones = join(raiz, "src", "shared", "AsuntoCard", "AsuntoDialogo", "ComoMeAfecta", "explicaciones.json");
export const propuestas = join(raiz, "data", "propuestas");
