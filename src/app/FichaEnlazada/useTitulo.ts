import { useEffect } from "react";

/** El título de la pestaña mientras la ficha está abierta; al cerrarla vuelve el de la sección. */
export function useTitulo(titulo: string | undefined): void {
  useEffect(() => {
    if (!titulo) return;
    const anterior = document.title;
    document.title = `${titulo} · PoliticAAAE`;
    return () => { document.title = anterior; };
  }, [titulo]);
}
