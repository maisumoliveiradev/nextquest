import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Qualquer requisição /api/* é redirecionada para freetogame.com
      // Isso evita bloqueio de CORS em desenvolvimento
      "/api": {
        target: "https://www.freetogame.com",
        changeOrigin: true,
        rewrite: (path) => path,
      },
    },
  },
});
