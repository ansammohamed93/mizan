import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Pages serves from docs/ at /mizan/, so base has to match the repo name.
export default defineConfig({
  base: "/mizan/",
  plugins: [react()],
  build: { outDir: "docs", emptyOutDir: true },
});
