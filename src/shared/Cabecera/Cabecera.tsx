import { Enlace } from "../navegacion/Enlace.tsx";
import { Icono, type NombreIcono } from "../Icono/Icono.tsx";
import { MenuLateral } from "./MenuLateral/MenuLateral.tsx";
import "./Cabecera.css";

export interface Pestana {
  id: string;
  texto: string;
  icono: NombreIcono;
}

export function Cabecera({ pestanas, activa, fecha }: { pestanas: Pestana[]; activa: string; fecha: string | null }) {
  return (
    <header className="cabecera">
      <Enlace className="cabecera__marca" ruta="" title="Ir al inicio" aria-current={activa === "inicio" ? "page" : undefined}><Icono nombre="votos" size={24} /> PoliticAAAE</Enlace>
      <nav className="cabecera__nav" aria-label="Secciones">
        {pestanas.map((p) => (
          <Enlace key={p.id} ruta={p.id} aria-current={p.id === activa ? "page" : undefined}>
            <Icono nombre={p.icono} size={24} />{p.texto}
          </Enlace>
        ))}
      </nav>
      {fecha && <span className="cabecera__fecha muted">Datos al {fecha}</span>}
      <MenuLateral pestanas={pestanas} activa={activa} fecha={fecha} />
    </header>
  );
}
