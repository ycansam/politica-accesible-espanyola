import { FiltroPerfiles } from "../../../shared/FiltroPerfiles/FiltroPerfiles.tsx";
import { IconoTema } from "../../../shared/IconoTema/IconoTema.tsx";
import { MarcaFiltro } from "../../../shared/MarcaFiltro/MarcaFiltro.tsx";
import { AsuntoCard } from "../../../shared/AsuntoCard/AsuntoCard.tsx";
import { BarraFiltros } from "../../../shared/BarraFiltros/BarraFiltros.tsx";
import { EstadoVacio } from "../../../shared/EstadoVacio/EstadoVacio.tsx";
import { Plegable } from "../../../shared/Plegable/Plegable.tsx";
import { LineaTiempo } from "../../../shared/LineaTiempo/LineaTiempo.tsx";
import { ListaAgrupada } from "../../../shared/ListaAgrupada/ListaAgrupada.tsx";
import { Pantalla } from "../../../shared/Pantalla/Pantalla.tsx";
import { SearchBox } from "../../../shared/SearchBox/SearchBox.tsx";
import { Segmentado } from "../../../shared/Segmentado/Segmentado.tsx";
import { Selector } from "../../../shared/Selector/Selector.tsx";
import { fechaLarga } from "../../../shared/services/format.ts";
import { TEMAS } from "../../../shared/services/temas.ts";
import { FiltroPartido } from "./FiltroPartido/FiltroPartido.tsx";
import { Marcador } from "./Marcador/Marcador.tsx";
import { useCongreso } from "./useCongreso.ts";
import "./CongresoScreen.css";

const CLASES = [{ id: "todo", texto: "Todo" }, { id: "Ley", texto: "Leyes" }, { id: "Decreto urgente", texto: "Decretos" }];

export function CongresoScreen() {
  const s = useCongreso();
  const subtitulo = `Leyes y decretos que han pasado por el Congreso${s.primera ? ` desde el ${fechaLarga(s.primera)}` : ""}. Pulsa una para ver qué votó cada partido, si consta.`;
  return (
    <Pantalla titulo="¿Qué ha votado el Congreso?" subtitulo={subtitulo}
      nota={<><strong>Aquí están las votaciones, no solo las leyes.</strong> Verás lo que se aprobó, lo que se rechazó y lo que se quedó a medias, con lo que votó cada partido. Que algo se votara no significa que sea ley. Lo que ya está publicado oficialmente está en «Leyes aprobadas».</>}
      activos={s.activos.length} onRestablecer={s.activos.length ? s.quitarFiltros : undefined} filtros={
      <>
          <MarcaFiltro activo={s.estadoTocado}>
            <Plegable titulo="Resultado" resumen={s.resumenEstado}>
              <p className="muted">{s.enTodos ? "Cifras de todos los gobiernos" : "Cifras y filtros del gobierno que estás viendo"}</p>
              <Marcador valor={s.estado} cuenta={s.cuenta} onChange={s.setEstado} />
            </Plegable>
          </MarcaFiltro>
          <BarraFiltros>
            <MarcaFiltro activo={!!s.texto}>
              <SearchBox value={s.texto} onChange={s.setTexto} placeholder="Busca: vivienda, pensiones…" />
            </MarcaFiltro>
            <MarcaFiltro activo={s.perfiles.length > 0}>
              <FiltroPerfiles elegidos={s.perfiles} onChange={s.setPerfiles} />
            </MarcaFiltro>
            <MarcaFiltro activo={!!s.partido}>
              <FiltroPartido partidos={s.partidos} partido={s.partido} sentido={s.sentido} onPartido={s.setPartido} onSentido={s.setSentido} />
            </MarcaFiltro>
            <MarcaFiltro activo={s.desglose}>
              <label className="congreso__desglose">
                <input type="checkbox" checked={s.desglose} onChange={(e) => s.setDesglose(e.target.checked)} />
                <span>Con voto por partido<small className="muted">De algunas votaciones las fuentes abiertas no dicen qué votó cada uno.</small></span>
              </label>
            </MarcaFiltro>
            <MarcaFiltro activo={!!s.tema}>
              <Selector etiqueta="Tema" valor={s.tema} onChange={s.setTema} marca={(t) => t && <IconoTema tema={t} />} opciones={[{ id: "", texto: "Todos los temas" }, ...TEMAS.map((t) => ({ id: t, texto: t }))]} />
            </MarcaFiltro>
            <MarcaFiltro activo={s.clase !== "todo"}>
              <Segmentado etiqueta="Tipo" opciones={CLASES} valor={s.clase} onChange={s.setClase} />
            </MarcaFiltro>
          </BarraFiltros>
        </>
    }>
      <LineaTiempo mandatos={s.mandatos} onSaltar={s.saltar} onFecha={s.setFechaVista} />
      <ListaAgrupada grupos={s.grupos} id={(a) => a.id} fecha={(a) => a.fecha} render={(a) => <AsuntoCard asunto={a} />} pager={s.pager}
        fin={`Ya lo has visto todo: ${s.total.toLocaleString("es-ES")} votaciones.`}
        vacio={s.fuera > 0
          ? <EstadoVacio texto={`Aquí no hay ninguna, pero hay ${s.fuera.toLocaleString("es-ES")} en otros resultados o gobiernos.`} accion={{ texto: s.fuera === 1 ? "Verla" : "Verlas", onClick: s.ampliar }} />
          : <EstadoVacio texto="No hay votaciones que coincidan con lo que buscas." accion={{ texto: "Quitar filtros", onClick: s.quitarFiltros }} />} />
    </Pantalla>
  );
}
