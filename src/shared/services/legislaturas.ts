/**
 * Fechas en que se disolvieron las Cortes. Al disolverse, lo que estaba sin aprobar decae.
 * Al convocarse elecciones nuevas, añadir aquí la fecha (BOE: «Real Decreto … de disolución»).
 */
export const DISOLUCIONES = ["2015-10-27", "2016-05-03", "2019-03-05", "2019-09-24", "2023-05-30", "2026-10-06"];

/** ¿Se disolvieron las Cortes después de esta fecha? */
export const decayo = (ultimaVotacion: string): boolean => DISOLUCIONES.some((d) => d > ultimaVotacion);

/** ¿Se disolvieron las Cortes entre esas dos fechas? */
export const disueltoEntre = (desde: string, hasta: string): boolean => DISOLUCIONES.some((d) => d > desde && d <= hasta);

/** Entre la disolución y las Cortes nuevas: [desde, hasta). Al constituirse, cerrar el último. */
export const SIN_CORTES: [string, string][] = [
  ["2011-09-27", "2011-12-13"], ["2015-10-27", "2016-01-13"], ["2016-05-03", "2016-07-19"], ["2019-03-05", "2019-05-21"],
  ["2019-09-24", "2019-12-03"], ["2023-05-30", "2023-08-17"], ["2026-10-06", "9999-12-31"],
];

/** ¿Las Cortes estaban disueltas? Entonces no hay Pleno: decide la Diputación Permanente. */
export const enDiputacionPermanente = (fecha: string): boolean => SIN_CORTES.some(([desde, hasta]) => fecha >= desde && fecha < hasta);
