import { useMemo, useState } from "react";
import { useDataset } from "../../../shared/data/useDataset.ts";
import { contarPorFecha } from "../services/aprobadas.ts";
import { desplazar, periodoDe, type Nivel } from "../services/periodo.ts";
import { conTransicion } from "./transicion.ts";

export function useCalendario() {
  const { asuntos } = useDataset();
  const aprobadas = useMemo(() => asuntos.filter((a) => a.estado === "adelante").sort((a, b) => b.fecha.localeCompare(a.fecha)), [asuntos]);
  const pendientes = useMemo(() => asuntos.filter((a) => a.estado === "debate").sort((a, b) => b.fecha.localeCompare(a.fecha)), [asuntos]);
  const cuentas = useMemo(() => contarPorFecha(aprobadas.map((a) => a.fecha)), [aprobadas]);
  const [hoy] = useState(() => new Date().toLocaleDateString("sv-SE"));
  // Se empieza por el último mes en que se aprobó algo: el de hoy puede estar vacío.
  const [fecha, setFecha] = useState(() => { const ultima = aprobadas[0]?.fecha; return !ultima || ultima.slice(0, 7) === hoy.slice(0, 7) ? hoy : ultima; });
  const [nivel, setNivel] = useState<Nivel>("mes");

  const ORDEN: Nivel[] = ["dia", "mes", "anio"];
  /** Cambia fecha y tamaño a la vez, con la animación que corresponda. */
  const ir = (nuevaFecha: string, nuevoNivel: Nivel) => {
    const movimiento = nuevoNivel !== nivel
      ? (ORDEN.indexOf(nuevoNivel) > ORDEN.indexOf(nivel) ? "alejar" : "acercar")
      : (nuevaFecha < fecha ? "anterior" : "siguiente");
    if (nuevaFecha === fecha && nuevoNivel === nivel) return;
    conTransicion(movimiento, () => { setFecha(nuevaFecha); setNivel(nuevoNivel); });
  };
  return {
    aprobadas, pendientes, cuentas, hoy, fecha, nivel,
    periodo: periodoDe(fecha, nivel),
    cambiarNivel: (nuevo: Nivel) => ir(fecha, nuevo),
    mover: (delta: number) => ir(desplazar(fecha, nivel, delta), nivel),
    elegirDia: (dia: string) => ir(dia, "dia"),
    abrirMes: (mes: string) => ir(mes === hoy.slice(0, 7) ? hoy : `${mes}-01`, "mes"),
    irAHoy: () => ir(hoy, "dia"),
  };
}
