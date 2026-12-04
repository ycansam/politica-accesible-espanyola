/** Cuántas hay por día, por mes y por año; las claves son "AAAA-MM-DD", "AAAA-MM" y "AAAA". */
export function contarPorFecha(fechas: string[]): Map<string, number> {
  const cuentas = new Map<string, number>();
  for (const fecha of fechas) {
    for (const clave of [fecha, fecha.slice(0, 7), fecha.slice(0, 4)]) cuentas.set(clave, (cuentas.get(clave) ?? 0) + 1);
  }
  return cuentas;
}
