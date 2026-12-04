import { Icono, type NombreIcono } from "../../../../shared/Icono/Icono.tsx";
import { AYUDAS } from "../../../../shared/Etiqueta/estados.ts";
import type { Estado } from "../../../../shared/services/asuntos.ts";
import { coincide, type Filtro } from "../filtro.ts";
import "./Marcador.css";

const ESTADOS_POSIBLES: Estado[] = ["adelante", "fracaso", "debate", "caducada"];

const OPCIONES: { id: Filtro; texto: string; icono?: NombreIcono }[] = [
  { id: "decididas", texto: "Aprobadas + fracasadas" },
  { id: "adelante", texto: "Aprobadas", icono: "check" },
  { id: "fracaso", texto: "Fracasaron", icono: "x" },
  { id: "caducada", texto: "Sin terminar", icono: "reloj" },
  { id: "debate", texto: "Sin decidir", icono: "reloj" },
  { id: "todas", texto: "Todas" },
];

interface Props {
  valor: Filtro;
  cuenta: (estado: Estado) => number;
  onChange: (filtro: Filtro) => void;
}

export function Marcador({ valor, cuenta, onChange }: Props) {
  const total = (filtro: Filtro) => ESTADOS_POSIBLES.filter((e) => coincide(filtro, e)).reduce((suma, e) => suma + cuenta(e), 0);
  const ayuda = AYUDAS[valor as Estado];
  return (
    <>
      <div className="marcador" role="group" aria-label="Filtrar por resultado">
        {OPCIONES.filter((o) => o.id !== "debate" || valor === o.id || total(o.id) > 0).map((o) => (
          <button key={o.id} className={`marcador__opcion marcador__opcion--${o.id}`} aria-pressed={valor === o.id} title={AYUDAS[o.id as Estado]?.texto} onClick={() => onChange(o.id)}>
            <span className="marcador__texto">{o.icono && <Icono nombre={o.icono} size={16} />}{o.texto}</span>
            <strong className="marcador__numero">{total(o.id).toLocaleString("es-ES")}</strong>
          </button>
        ))}
      </div>
      {/* A la vista al filtrar: en el móvil no hay forma de ver el tooltip. */}
      {ayuda && <p className="marcador__ayuda"><strong>¿Qué significa «{ayuda.nombre}»?</strong> {ayuda.texto}</p>}
    </>
  );
}
