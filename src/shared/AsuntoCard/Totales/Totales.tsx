import { BarraVotos } from "../../BarraVotos/BarraVotos.tsx";
import type { Asunto } from "../../services/asuntos.ts";

/** Resultado oficial sin desglose por partido. */
export function Totales({ cifras }: { cifras: NonNullable<Asunto["cifras"]> }) {
  return (
    <>
      <BarraVotos totales={{ apoya: cifras.si, rechaza: cifras.no, abstiene: cifras.abstencion, ausente: 0 }} tamano="pequena" />
      <span>{cifras.si} a favor · {cifras.no} en contra</span>
      <span className="muted">Solo hay totales: el Congreso no ha publicado en datos abiertos qué votó cada partido.</span>
    </>
  );
}
