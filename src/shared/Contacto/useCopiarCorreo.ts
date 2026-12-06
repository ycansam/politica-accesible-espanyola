import { useEffect, useState } from "react";

const DURACION = 3000;

/** Copia una dirección de correo al portapapeles. Si el navegador no deja, devuelve la dirección para copiarla a mano. */
export function useCopiarCorreo(correo: string) {
  const [estado, setEstado] = useState<"" | "copiado" | "manual">("");
  useEffect(() => {
    if (estado !== "copiado") return;
    const espera = setTimeout(() => setEstado(""), DURACION);
    return () => clearTimeout(espera);
  }, [estado]);
  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(correo);
      setEstado("copiado");
    } catch {
      setEstado("manual");
    }
  };
  return { estado, copiar };
}
