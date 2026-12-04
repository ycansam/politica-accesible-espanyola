/** Reparte la cola entre varios trabajadores; al primer error, nadie coge más trabajo. */
export async function repartir<T, W>(cola: T[], trabajadores: W[], hacer: (trabajador: W, tarea: T) => Promise<void>): Promise<void> {
  let siguiente = 0;
  let fallo: { error: unknown } | undefined;
  await Promise.all(trabajadores.map(async (trabajador) => {
    while (!fallo && siguiente < cola.length) {
      try {
        await hacer(trabajador, cola[siguiente++]!);
      } catch (error) {
        fallo ??= { error };
      }
    }
  }));
  if (fallo) throw fallo.error;
}

/** Reintenta fallos pasajeros (red, página lenta). Lo que `definitivo` marque se lanza sin insistir. */
export async function reintentar<T>(accion: () => Promise<T>, definitivo: (error: unknown) => boolean, esperaMs = 5000, intentos = 3): Promise<T> {
  for (let intento = 1; ; intento++) {
    try {
      return await accion();
    } catch (error) {
      if (intento >= intentos || definitivo(error)) throw error;
      await new Promise((listo) => setTimeout(listo, esperaMs * intento));
    }
  }
}
