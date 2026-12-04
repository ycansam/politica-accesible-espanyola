import { BarraVotos } from "../../BarraVotos/BarraVotos.tsx";
import type { Bando } from "../../services/posturas.ts";
import type { Lados } from "../../services/protagonistas.ts";
import { Partidos } from "../Partidos/Partidos.tsx";

export function Cifras({ totales, lados }: { totales: Record<Bando, number>; lados: Lados }) {
  return (
    <>
      <BarraVotos totales={totales} tamano="pequena" />
      <span>{totales.apoya} a favor · {totales.rechaza} en contra</span>
      <Partidos lados={lados} />
    </>
  );
}
