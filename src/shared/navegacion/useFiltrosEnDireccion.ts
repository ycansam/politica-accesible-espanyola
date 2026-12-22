import { useEffect, useRef } from "react";
import { fichaDeRuta } from "../services/enlaces.ts";
import { consultaActual, ponerConsulta, rutaActual, useConsulta, useRuta } from "./navegacion.ts";

/** Al escribir en el buscador no se toca la dirección con cada letra: algunos navegadores lo limitan. */
const ESPERA = 250;

/**
 * Mantiene los filtros en la dirección, para poder compartirlos y volver a ellos.
 * `consulta`: los filtros de ahora. `alLlegar`: la dirección ha cambiado por fuera (atrás, menú).
 * Con una ficha abierta la dirección es la de la ficha y no se toca.
 */
export function useFiltrosEnDireccion(consulta: string, alLlegar: (parametros: URLSearchParams) => void): void {
  const conFicha = fichaDeRuta(useRuta()) !== null;
  const enDireccion = useConsulta();
  const escrita = useRef(consulta);
  useEffect(() => {
    if (conFicha) return;
    const espera = setTimeout(() => {
      if (fichaDeRuta(rutaActual())) return;
      escrita.current = consulta;
      if (consultaActual() !== consulta) ponerConsulta(consulta);
    }, ESPERA);
    return () => clearTimeout(espera);
  }, [consulta, conFicha]);
  const veniaDeFicha = useRef(conFicha);
  useEffect(() => {
    const volvia = veniaDeFicha.current;
    veniaDeFicha.current = conFicha;
    // Al cerrar una ficha mandan los filtros que había debajo.
    if (conFicha || volvia || enDireccion === escrita.current) return;
    escrita.current = enDireccion;
    alLlegar(new URLSearchParams(enDireccion));
  }, [enDireccion, conFicha]);
}
