import { Etiqueta, type Tono } from "../../Etiqueta/Etiqueta.tsx";
import type { NombreIcono } from "../../Icono/Icono.tsx";
import { grupoDe } from "../../services/grupos.ts";
import { BANDOS, bandoDe, type Bando } from "../../services/posturas.ts";
import { BarraVotos } from "../../BarraVotos/BarraVotos.tsx";
import type { GrupoVoto } from "../../types.ts";
import "./VotoPartidos.css";

type Partido = GrupoVoto & { postura: Bando | "dividido" };

const TONOS: Record<Bando | "dividido", Tono> = { apoya: "ok", rechaza: "ko", abstiene: "wait", ausente: "otro", dividido: "otro" };

const ICONOS: Partial<Record<Bando | "dividido", NombreIcono>> = { apoya: "check", rechaza: "x" };

function totalesDe(g: GrupoVoto, contraria: boolean): Record<Bando, number> {
  const total: Record<Bando, number> = { apoya: 0, rechaza: 0, abstiene: 0, ausente: 0 };
  for (const voto of ["si", "no", "abstencion", "noVota"] as const) total[bandoDe(voto, contraria)] += g[voto];
  return total;
}

interface Props {
  partidos: Partido[];
  contraria: boolean;
  resaltado: string | null;
  resaltar: (grupo: string) => void;
}

export function VotoPartidos({ partidos, contraria, resaltado, resaltar }: Props) {
  return (
    <ul className="partidos">
      {partidos.map((p) => {
        const info = grupoDe(p.grupo);
        const t = totalesDe(p, contraria);
        return (
          <li key={p.grupo}>
            <button className="partidos__fila" aria-pressed={resaltado === p.grupo} onClick={() => resaltar(p.grupo)}
              aria-label={`${info.nombre}: ${t.apoya} a favor, ${t.rechaza} en contra, ${t.abstiene} abstenciones, ${t.ausente} no votaron`}>
              <i className="partidos__punto" style={{ background: info.color }} />
              <span className="partidos__nombre">{info.nombre} <small className="muted">{p.escanos}</small></span>
              <Etiqueta tono={TONOS[p.postura]} icono={ICONOS[p.postura]}>{p.postura === "dividido" ? "Dividido" : BANDOS[p.postura]}</Etiqueta>
              <span className="partidos__barra"><BarraVotos totales={t} tamano="pequena" /></span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
