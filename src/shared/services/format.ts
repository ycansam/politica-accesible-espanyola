const FECHA = new Intl.DateTimeFormat("es-ES", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

export const fechaLarga = (iso: string): string => FECHA.format(new Date(`${iso}T00:00:00Z`));

/** Sin tildes ni mayúsculas, para buscar. */
/** Texto para comparar búsquedas: sin tildes ni mayúsculas, y «37.5» igual que «37,5». */
export const plano = (text: string): string => text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().replace(/(\d)\.(?=\d(?!\d))/g, "$1,");

const formato = (opciones: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("es-ES", { ...opciones, timeZone: "UTC" });
const CORTA = formato({ day: "numeric", month: "short" });
const MES = formato({ month: "long" });
const CON_DIA = formato({ weekday: "long", day: "numeric", month: "long", year: "numeric" });
const mayuscula = (texto: string) => texto.charAt(0).toUpperCase() + texto.slice(1);
const fecha = (iso: string) => new Date(`${iso}T00:00:00Z`);

export const fechaCorta = (iso: string): string => CORTA.format(fecha(iso)).replace(/\./g, "");
/** "2026-09" → "Septiembre de 2026" */
export const mesTitulo = (mes: string): string => `${mayuscula(MES.format(fecha(`${mes}-01`)))} de ${mes.slice(0, 4)}`;
export const fechaConDia = (iso: string): string => mayuscula(CON_DIA.format(fecha(iso)));
