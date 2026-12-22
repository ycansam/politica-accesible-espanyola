const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

/** "2023-04-17" → "abr 2023". */
export const mesAnio = (fecha: string): string => `${(MESES[Number(fecha.slice(5, 7)) - 1] ?? "").slice(0, 3)} ${fecha.slice(0, 4)}`;

/** "2018 – 2020", siempre del principio al final; sin `hasta`, sigue en marcha. */
export const tramoAnios = (desde: string, hasta: string | null): string => `${desde.slice(0, 4)} – ${hasta ? hasta.slice(0, 4) : "hoy"}`;

/** "2023-04-17" → "abril de 2023". */
export const mesLargo = (fecha: string): string => `${MESES[Number(fecha.slice(5, 7)) - 1] ?? ""} de ${fecha.slice(0, 4)}`;
