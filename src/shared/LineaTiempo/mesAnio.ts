const MESES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

/** "2023-04-17" → "04.2023": mes y año. */
export const mesAnio = (fecha: string): string => `${fecha.slice(5, 7)}.${fecha.slice(0, 4)}`;

/** "2023-04-17" → "abril de 2023". */
export const mesLargo = (fecha: string): string => `${MESES[Number(fecha.slice(5, 7)) - 1] ?? ""} de ${fecha.slice(0, 4)}`;
