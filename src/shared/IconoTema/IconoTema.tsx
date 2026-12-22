import { Icono, type NombreIcono } from "../Icono/Icono.tsx";

const ICONOS: Record<string, NombreIcono> = {
  "Vivienda": "vivienda",
  "Pensiones": "baston",
  "Trabajo": "maletin",
  "Impuestos y dinero": "ahorro",
  "Sanidad": "salud",
  "Educación": "birrete",
  "Justicia y seguridad": "balanza",
  "Igualdad y derechos": "personas",
  "Transporte": "autobus",
  "Campo y medio ambiente": "hoja",
  "Consumo y empresas": "tienda",
};

/** Ayuda a reconocer el tema de un vistazo; el nombre va siempre al lado. */
export const IconoTema = ({ tema, size = 18 }: { tema: string; size?: number }) => <Icono nombre={ICONOS[tema] ?? "puntos"} size={size} />;
