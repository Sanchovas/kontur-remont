import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  // Относительный base позволяет открывать сборку из любой подпапки
  // (GitHub Pages, портфолио) без правок конфига.
  base: "./",
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
  },
});
