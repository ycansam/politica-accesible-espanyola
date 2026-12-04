import { useEffect, useState } from "react";
import { ocultarAlBajar } from "./ocultarAlBajar.ts";

export function useAlBajar(): boolean {
  const [oculta, setOculta] = useState(false);
  useEffect(() => {
    let paso = { oculta: false, y: window.scrollY };
    const alMover = () => {
      paso = ocultarAlBajar(paso, window.scrollY);
      setOculta(paso.oculta);
    };
    window.addEventListener("scroll", alMover, { passive: true });
    return () => window.removeEventListener("scroll", alMover);
  }, []);
  return oculta;
}
