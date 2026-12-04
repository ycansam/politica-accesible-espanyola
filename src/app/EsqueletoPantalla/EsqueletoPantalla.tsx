import type { ReactNode } from "react";
import { Esqueleto } from "../../shared/Esqueleto/Esqueleto.tsx";
import { PanelFiltros } from "../../shared/Pantalla/PanelFiltros/PanelFiltros.tsx";
import "../../shared/Pantalla/Pantalla.css";
import type { ScreenName } from "../screens.tsx";
import "./EsqueletoPantalla.css";

const Hueco = ({ forma }: { forma: string }) => <div className={`hueco hueco--${forma}`} />;
const veces = (n: number, forma: string) => Array.from({ length: n }, (_, i) => <Hueco key={i} forma={forma} />);
const titulo = <div><Hueco forma="titulo" /><Hueco forma="linea" /></div>;

/** Misma estructura que `Pantalla` con filtros, para que nada se mueva al llegar los datos. */
const conPanel = (contenido: ReactNode, centrado = false) => (
  <section className="pantalla pantalla--lateral">
    <PanelFiltros activos={0}>{veces(4, "campo")}</PanelFiltros>
    <div className={`pantalla pantalla__principal${centrado ? " pantalla__principal--centrado" : ""}`}>{titulo}{contenido}</div>
  </section>
);
const lista = conPanel(<><Hueco forma="banda" /><Esqueleto n={8} /></>);
const lectura = <div className="hueco-columna">{titulo}{veces(4, "bloque")}</div>;

const FORMAS: Record<ScreenName, ReactNode> = {
  inicio: <div className="hueco-columna hueco-columna--ancha"><Hueco forma="portada" /><div className="hueco-fila">{veces(5, "bloque")}</div></div>,
  congreso: lista,
  leyes: lista,
  calendario: <div className="pantalla">{titulo}<div className="hueco-fila"><Hueco forma="portada" /><Hueco forma="portada" /></div></div>,
  gobiernos: conPanel(<><div className="hueco-fila">{veces(3, "tarjeta")}</div><Hueco forma="bloque" /><Hueco forma="portada" /></>, true),
  glosario: lectura,
  legal: lectura,
};

/** El hueco de cada sección mientras cargan los datos. */
export function EsqueletoPantalla({ pantalla }: { pantalla: ScreenName }) {
  return (
    <>
      <p className="sr-only" role="status">Cargando…</p>
      <div aria-hidden="true" inert>{FORMAS[pantalla]}</div>
    </>
  );
}
