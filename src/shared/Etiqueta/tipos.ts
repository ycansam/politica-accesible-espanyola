import type { Rango } from "../types.ts";

export function tonoDeRango(rango: Rango): "ley" | "urg" | "otro" {
  if (rango === "Constitución" || rango === "Ley Orgánica" || rango === "Ley") return "ley";
  return rango === "Real Decreto-ley" ? "urg" : "otro";
}
