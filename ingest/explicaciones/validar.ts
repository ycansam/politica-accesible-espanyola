import type { Explicacion } from "../../src/shared/AsuntoCard/AsuntoDialogo/ComoMeAfecta/useExplicacion.ts";

export interface Borrador {
  n: string;
  que: string;
  afecta?: { perfil: string; texto: string; cita: string }[];
}

const PERFILES = ["trabajador", "joven", "empresa", "pensionista", "familia", "vivienda", "empleado-publico"];
const plano = (t: string) => t.toLowerCase().replace(/[«»"“”']/g, "").replace(/\s+/g, " ").trim();

/** Solo se publica un apartado si su cita está tal cual en el texto de la norma. */
export function validar(borrador: Borrador, texto: string): Explicacion {
  const fuente = plano(texto);
  const vistos = new Set<string>();
  const afecta = (borrador.afecta ?? []).filter((a) => {
    const cita = plano(a.cita ?? "").replace(/[.…]+$/, "");
    const vale = PERFILES.includes(a.perfil) && !vistos.has(a.perfil) && !!a.texto && cita.length > 30 && fuente.includes(cita);
    if (vale) vistos.add(a.perfil);
    return vale;
  });
  return { que: borrador.que, afecta: afecta.map(({ perfil, texto: t }) => ({ perfil, texto: t })) };
}
