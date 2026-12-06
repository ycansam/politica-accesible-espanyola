import { Segmentado } from "../../../shared/Segmentado/Segmentado.tsx";
import { Comparativa } from "./Comparativa/Comparativa.tsx";
import { Bloque } from "./Bloque/Bloque.tsx";
import { Pantalla } from "../../../shared/Pantalla/Pantalla.tsx";
import { FiltroPerfiles } from "../../../shared/FiltroPerfiles/FiltroPerfiles.tsx";
import { IndicadorFiltro } from "./IndicadorFiltro/IndicadorFiltro.tsx";
import { Legislaturas } from "./Legislaturas/Legislaturas.tsx";
import { SelectorRival } from "./SelectorRival/SelectorRival.tsx";
import { useGobiernos } from "./useGobiernos.ts";
import "./GobiernosScreen.css";

export function GobiernosScreen() {
  const s = useGobiernos();
  return (
    <Pantalla centrado titulo="Resumen por gobierno" subtitulo="Quién apoyó y quién rechazó lo que se presentó, con las votaciones que tenemos desde 2012." activos={s.perfiles.length} onRestablecer={s.restablecer} filtros={
      <div className="gobiernos__filtros">
        <SelectorRival partidos={s.rivales} elegido={s.rival} onChange={s.setRival} />
        <FiltroPerfiles elegidos={s.perfiles} onChange={s.setPerfiles} />
      </div>
    }>
      <Segmentado etiqueta="Gobierno" opciones={s.gobiernos} valor={s.id} onChange={s.setId} />
      <Legislaturas etapas={s.etapas.filter((e) => e.mandato.gobierno.id === s.id)} elegidas={s.elegidas} onChange={s.elegirEtapa} />
      <IndicadorFiltro elegidos={s.perfiles} onChange={s.setPerfiles} />
      <p className="gobiernos__periodo">
        <span>{s.periodo}</span>
        {s.elegidas.length > 0 && <button type="button" onClick={s.verTodas}>Ver todas</button>}
      </p>
      {s.ausentes.length > 0 && (
        <p className="gobiernos__ausentes">
          Sin votos sobre propuestas del Gobierno en {s.elegidas.length > 1 ? "esas legislaturas" : "esta legislatura"}: {s.ausentes.map((x) => x.nombre).join(", ")}. Salen al final de las barras con el motivo. Eligiendo todas, sí aparecen con sus votos.
        </p>
      )}
      <details className="gobiernos__nota">
        <summary>Cómo se cuenta</summary>
        <p>Cada ley cuenta una vez, con la votación sobre la ley entera. A veces es solo la primera (si se estudia o no), no la definitiva. Las que no tienen el voto de cada partido no entran en las comparaciones, ni las que no indican quién las presentó.</p>
        <p>«El partido del Gobierno» es el del presidente: no incluye a sus socios. A quién afecta cada ley lo ha clasificado una inteligencia artificial y puede fallar; Un voto en contra no explica el motivo.</p>
      </details>
      <Bloque resumen={s.resumen} partido={s.partido} rival={s.rival} deLosDemas={s.deLosDemas} alosDemas={s.alosDemas}>
        <Comparativa asuntos={s.delPeriodo} gobernante={s.partido} resaltado={s.rival} ausentes={s.ausentes} />
      </Bloque>
    </Pantalla>
  );
}
