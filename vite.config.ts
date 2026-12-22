import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { paginas } from "./build/paginas.ts";
import { seguridad } from "./build/seguridad.ts";

// BASE_PATH es la carpeta donde se publica (en GitHub Pages, la del repositorio).
export default defineConfig({ base: process.env.BASE_PATH ?? "/", plugins: [react(), seguridad(), paginas()] });
