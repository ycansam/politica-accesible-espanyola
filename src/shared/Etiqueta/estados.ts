import type { Estado } from "../services/asuntos.ts";

export const ESTADOS: Record<Estado, { icono: "check" | "x" | "reloj"; texto: string; tono: "ok" | "ko" | "wait" }> = {
  adelante: { icono: "check", texto: "Aprobada", tono: "ok" },
  fracaso: { icono: "x", texto: "Fracasó", tono: "ko" },
  debate: { icono: "reloj", texto: "Sin decidir", tono: "wait" },
  caducada: { icono: "reloj", texto: "Se quedó sin terminar", tono: "wait" },
};

export const SIN_TERMINAR = "No se aprobó ni se rechazó: se quedó a medias. Suele ser porque se convocaron elecciones antes de acabar, quien la presentó la retiró o se unió a otra propuesta. No es ley.";
export const SIN_DECIDIR = "Todavía no hay resultado final y puede aprobarse o rechazarse. Si es una ley, se está tramitando y aún no se aplica. Si es un decreto urgente, ya está en vigor, pero el Congreso tiene 30 días para confirmarlo o tumbarlo.";

/** Los estados que no se entienden solo con su nombre. */
export const AYUDAS: Partial<Record<Estado, { nombre: string; texto: string }>> = {
  caducada: { nombre: "Sin terminar", texto: SIN_TERMINAR },
  debate: { nombre: "Sin decidir", texto: SIN_DECIDIR },
};

export const SIN_PLENO = "Con las Cortes disueltas por elecciones no hay Pleno. Mientras tanto decide la Diputación Permanente: unos pocos diputados que representan a los partidos en la misma proporción que en el Congreso. La Constitución le permite confirmar o rechazar decretos urgentes, y su decisión vale igual.";
