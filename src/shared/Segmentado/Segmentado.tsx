import "./Segmentado.css";

export interface Opcion {
  id: string;
  texto: string;
  cuenta?: number;
}

export function Segmentado({ etiqueta, opciones, valor, onChange }: { etiqueta: string; opciones: Opcion[]; valor: string; onChange: (id: string) => void }) {
  return (
    <div className="segmentado" role="group" aria-label={etiqueta}>
      {opciones.map((o) => (
        <button key={o.id} className="segmentado__opcion" aria-pressed={o.id === valor} onClick={() => onChange(o.id)}>
          {o.texto}{o.cuenta !== undefined && <span className="segmentado__cuenta"> {o.cuenta.toLocaleString("es-ES")}</span>}
        </button>
      ))}
    </div>
  );
}
