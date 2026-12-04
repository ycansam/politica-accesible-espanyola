import { Icono } from "../Icono/Icono.tsx";
import { useCompartir } from "./useCompartir.ts";
import "./Compartir.css";

export function Compartir({ ruta }: { ruta: string }) {
  const s = useCompartir(ruta);
  return (
    <div className="compartir">
      <button className="compartir__boton" onClick={s.copiar}><Icono nombre="compartir" />Copiar enlace</button>
      {/* Siempre presente para que los lectores de pantalla anuncien el cambio. */}
      <span className="compartir__toast" role="status">{s.aviso}</span>
    </div>
  );
}
