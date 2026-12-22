import { Pie } from "../shared/Pie/Pie.tsx";
import { BarraMovil } from "../shared/BarraMovil/BarraMovil.tsx";
import { Cabecera } from "../shared/Cabecera/Cabecera.tsx";
import { DatasetContext, useDatasetLoader } from "../shared/data/useDataset.ts";
import { useInicio } from "../shared/data/useInicio.ts";
import { EstadoVacio } from "../shared/EstadoVacio/EstadoVacio.tsx";
import { InicioScreen } from "../features/inicio/InicioScreen/InicioScreen.tsx";
import { EsqueletoPantalla } from "./EsqueletoPantalla/EsqueletoPantalla.tsx";
import { diasDeRetraso } from "../shared/services/antiguedad.ts";
import { fechaLarga } from "../shared/services/format.ts";
import { FichaEnlazada } from "./FichaEnlazada/FichaEnlazada.tsx";
import { SCREENS } from "./screens.tsx";
import { useScreen } from "./useScreen.ts";
import { useCambioDePantalla } from "./useCambioDePantalla.ts";
import "./App.css";

const PESTANAS = Object.entries(SCREENS).filter(([, s]) => !s.fueraDelMenu).map(([id, s]) => ({ id, texto: s.label, corto: s.corto, icono: s.icon }));

export function App() {
  const { screen, ficha } = useScreen();
  const enInicio = screen === "inicio";
  // La portada se pinta con un resumen; lo completo se pide al entrar en una sección o abrir una ficha.
  const inicio = useInicio(enInicio);
  const datos = useDatasetLoader(!enInicio || ficha !== null);
  const principal = useCambioDePantalla(screen, SCREENS[screen].label);
  const actualizado = datos.status === "ready" ? datos.data.meta.actualizado : inicio.status === "ready" ? inicio.data.actualizado : null;
  const retraso = actualizado === null ? null : diasDeRetraso(actualizado, Date.now());
  const fecha = actualizado && fechaLarga(actualizado.slice(0, 10));
  const estado = enInicio ? inicio.status : datos.status;
  const falla = estado === "error" || (ficha && datos.status === "error");
  return (
    <div className="app">
      <a className="app__saltar" href="#contenido">Saltar al contenido</a>
      <Cabecera pestanas={PESTANAS} activa={screen} fecha={fecha} />
      {retraso !== null && <p className="app__retraso" role="note">Los datos son del {fecha}, hace {retraso} días. Puede faltar lo aprobado o votado después.</p>}
      <main id="contenido" ref={principal} tabIndex={-1}>
        {estado === "loading" && <EsqueletoPantalla pantalla={screen} />}
        {falla && (
          <>
            <EstadoVacio texto="No hemos podido cargar los datos." accion={{ texto: "Volver a intentarlo", onClick: () => location.reload() }} />
            {import.meta.env.DEV && <p className="muted">Ejecuta <code>npm run update</code></p>}
          </>
        )}
        {enInicio && inicio.status === "ready" && <InicioScreen datos={inicio.data} />}
        {ficha && enInicio && datos.status === "loading" && <p className="app__abriendo" role="status">Abriendo la ficha…</p>}
        {datos.status === "ready" && (
          <DatasetContext value={datos.data}>
            {!enInicio && SCREENS[screen].render()}
            {ficha && <FichaEnlazada key={ficha.id} ficha={ficha} pantalla={screen} />}
          </DatasetContext>
        )}
      </main>
      <Pie fecha={fecha} />
      <BarraMovil pestanas={PESTANAS} activa={screen} fecha={fecha} />
    </div>
  );
}
