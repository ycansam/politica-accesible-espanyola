import type { ReactNode } from "react";
import { CalendarioScreen } from "../features/calendario/CalendarioScreen/CalendarioScreen.tsx";
import { CongresoScreen } from "../features/congreso/CongresoScreen/CongresoScreen.tsx";
import { LeyesScreen } from "../features/leyes/LeyesScreen/LeyesScreen.tsx";
import { GobiernosScreen } from "../features/gobiernos/GobiernosScreen/GobiernosScreen.tsx";
import { GlosarioScreen } from "../features/glosario/GlosarioScreen/GlosarioScreen.tsx";
import { LegalScreen } from "../features/legal/LegalScreen/LegalScreen.tsx";
import type { NombreIcono } from "../shared/Icono/Icono.tsx";

export type ScreenName = "inicio" | "congreso" | "leyes" | "calendario" | "gobiernos" | "glosario" | "legal";

/** «inicio» la pinta `App`: no necesita los datos completos. */
export const SCREENS: Record<ScreenName, { label: string; corto?: string; icon: NombreIcono; render: () => ReactNode; fueraDelMenu?: boolean }> = {
  inicio: { label: "Inicio", icon: "inicio", fueraDelMenu: true, render: () => null },
  congreso: { label: "Votaciones", icon: "votos", render: () => <CongresoScreen /> },
  leyes: { label: "Leyes aprobadas", corto: "Leyes", icon: "documento", render: () => <LeyesScreen /> },
  calendario: { label: "Calendario", icon: "calendario", render: () => <CalendarioScreen /> },
  gobiernos: { label: "Gobiernos", icon: "gobierno", render: () => <GobiernosScreen /> },
  glosario: { label: "Glosario", icon: "libro", render: () => <GlosarioScreen /> },
  legal: { label: "Aviso legal", icon: "documento", render: () => <LegalScreen />, fueraDelMenu: true },
};
