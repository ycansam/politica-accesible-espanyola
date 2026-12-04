import { useEffect, useState } from "react";
import { direccion } from "../navegacion/navegacion.ts";

const COPIADO = "Enlace copiado. Ya puedes pegarlo.";
const DURACION = 3000;

/** Copia el enlace al portapapeles. */
export function useCompartir(ruta: string) {
  const [aviso, setAviso] = useState("");
  // El aviso de copiado se va solo; si falló se queda, porque lleva el enlace que hay que copiar a mano.
  useEffect(() => {
    if (aviso !== COPIADO) return;
    const espera = setTimeout(() => setAviso(""), DURACION);
    return () => clearTimeout(espera);
  }, [aviso]);
  const copiar = async () => {
    const url = `${location.origin}${direccion(ruta)}`;
    try {
      await navigator.clipboard.writeText(url);
      setAviso(COPIADO);
    } catch {
      setAviso(`Copia este enlace: ${url}`);
    }
  };
  return { aviso, copiar };
}
