import react from "@vitejs/plugin-react";
import { copyFileSync } from "node:fs";
import { defineConfig, type Plugin } from "vite";

// GitHub Pages no sabe de rutas como /ley/…: sirve 404.html, que es la misma web y la resuelve.
const paginaDeReserva: Plugin = { name: "pagina-de-reserva", closeBundle: () => copyFileSync("dist/index.html", "dist/404.html") };

// BASE_PATH es la carpeta donde se publica (en GitHub Pages, la del repositorio).
export default defineConfig({ base: process.env.BASE_PATH ?? "/", plugins: [react(), paginaDeReserva] });
