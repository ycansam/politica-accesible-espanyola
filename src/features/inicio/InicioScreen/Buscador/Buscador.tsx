import { useState, type FormEvent } from "react";
import { navegar } from "../../../../shared/navegacion/navegacion.ts";
import { SearchBox } from "../../../../shared/SearchBox/SearchBox.tsx";

/** Lleva a Votaciones con lo buscado, donde se mira en todos los resultados. */
export function Buscador() {
  const [texto, setTexto] = useState("");
  const buscar = (e: FormEvent) => {
    e.preventDefault();
    const q = texto.trim();
    navegar(q ? `congreso?${new URLSearchParams({ q })}` : "congreso");
    window.scrollTo(0, 0);
  };
  return (
    <form className="inicio__buscar" role="search" onSubmit={buscar}>
      <SearchBox value={texto} onChange={setTexto} placeholder="Busca una ley: alquiler, pensiones…" />
      <button type="submit">Buscar</button>
    </form>
  );
}
