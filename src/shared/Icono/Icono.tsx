/* Trazados de Lucide (licencia ISC, https://lucide.dev). */
const TRAZOS = {
  mas: "M4 6h16M4 12h16M4 18h16",
  libro: "M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2zM22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z",
  gobierno: "M3 3v18h18M8 17v-6M13 17V7M18 17v-9",
  info: "M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0M12 16v-4M12 8h.01",
  inicio: "m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z",
  compartir: "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v13",
  check: "M20 6 9 17l-5-5",
  x: "M18 6 6 18M6 6l12 12",
  reloj: "M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0M12 6v6l4 2",
  buscar: "M3 11a8 8 0 1 0 16 0a8 8 0 1 0-16 0m18 10-4.3-4.3",
  izq: "m15 18-6-6 6-6",
  der: "m9 18 6-6-6-6",
  filtros: "M3 6h18M7 12h10M10 18h4",
  externo: "M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",
  votos: "M3 21h18M5 21V10M19 21V10M9 21V10M15 21V10M2 10l10-7 10 7Z",
  documento: "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h8",
  persona: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2M8 7a4 4 0 1 0 8 0a4 4 0 1 0-8 0",
  correo: "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 7l-10 7L2 7",
  calendario: "M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM16 2v4M8 2v4M3 10h18",
} as const;

export type NombreIcono = keyof typeof TRAZOS;

export function Icono({ nombre, size = 20 }: { nombre: NombreIcono; size?: number }) {
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={TRAZOS[nombre]} />
    </svg>
  );
}
