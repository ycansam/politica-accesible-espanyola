import "./EstadoVacio.css";

export function EstadoVacio({ texto, accion }: { texto: string; accion?: { texto: string; onClick: () => void } }) {
  return (
    <div className="estado-vacio">
      <p>{texto}</p>
      {accion && <button onClick={accion.onClick}>{accion.texto}</button>}
    </div>
  );
}
