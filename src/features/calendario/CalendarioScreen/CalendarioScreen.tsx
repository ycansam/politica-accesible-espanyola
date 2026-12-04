import { Pantalla } from "../../../shared/Pantalla/Pantalla.tsx";
import { Aprobadas } from "./Aprobadas/Aprobadas.tsx";
import { Calendario } from "./Calendario/Calendario.tsx";
import { useCalendario } from "./useCalendario.ts";
import "./CalendarioScreen.css";

export function CalendarioScreen() {
  const s = useCalendario();
  return (
    <Pantalla titulo="¿Qué se aprobó cada día?" subtitulo="Mira un día, un mes o un año. A la derecha tienes lo aprobado en esas fechas.">
      <div className="calendario">
        <Calendario s={s} />
        <Aprobadas aprobadas={s.aprobadas} pendientes={s.pendientes} periodo={s.periodo} />
      </div>
    </Pantalla>
  );
}
