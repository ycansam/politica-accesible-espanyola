import { Icono } from "../../../../shared/Icono/Icono.tsx";
import { fechaLarga, mesTitulo } from "../../../../shared/services/format.ts";
import type { Nivel } from "../../services/periodo.ts";
import type { useCalendario } from "../useCalendario.ts";
import { AnioVista } from "./AnioVista/AnioVista.tsx";
import { DiaVista } from "./DiaVista/DiaVista.tsx";
import { Leyenda } from "./Leyenda/Leyenda.tsx";
import { MesVista } from "./MesVista/MesVista.tsx";
import "./Calendario.css";
import "./transiciones.css";

const UNIDAD: Record<Nivel, string> = { dia: "Día", mes: "Mes", anio: "Año" };

/** Un solo marco con tres tamaños: día, mes y año. */
export function Calendario({ s }: { s: ReturnType<typeof useCalendario> }) {
  const titulo = s.nivel === "dia" ? fechaLarga(s.fecha) : s.nivel === "mes" ? mesTitulo(s.periodo) : s.periodo;
  const atras = s.nivel === "dia"
    ? { nivel: "mes" as const, texto: mesTitulo(s.fecha.slice(0, 7)).split(" ")[0]! }
    : s.nivel === "mes" ? { nivel: "anio" as const, texto: s.fecha.slice(0, 4) } : null;
  return (
    <div className="marco">
      <div className="marco__barra">
        {atras && (
          <button className="marco__atras" onClick={() => s.cambiarNivel(atras.nivel)} aria-label={`Volver a ${atras.texto}`}>
            <Icono nombre="izq" />{atras.texto}
          </button>
        )}
        <button className="marco__hoy" onClick={s.irAHoy}>Hoy</button>
      </div>
      <div className="marco__nav">
        <h2 className="marco__titulo" aria-live="polite">{titulo.replace(" de " + s.fecha.slice(0, 4), "")}{s.nivel !== "anio" && <span> {s.fecha.slice(0, 4)}</span>}</h2>
        <button onClick={() => s.mover(-1)} aria-label={`${UNIDAD[s.nivel]} anterior`}><Icono nombre="izq" /></button>
        <button onClick={() => s.mover(1)} aria-label={`${UNIDAD[s.nivel]} siguiente`}><Icono nombre="der" /></button>
      </div>
      <div key={s.nivel} className="marco__vista">
        {s.nivel === "dia" && <DiaVista fecha={s.fecha} hoy={s.hoy} cuentas={s.cuentas} onElegir={s.elegirDia} />}
        {s.nivel === "mes" && <MesVista month={s.periodo} cuentas={s.cuentas} hoy={s.hoy} onElegir={s.elegirDia} />}
        {s.nivel === "anio" && <AnioVista anio={s.periodo} cuentas={s.cuentas} hoy={s.hoy} onMes={s.abrirMes} />}
      </div>
      <Leyenda />
    </div>
  );
}
