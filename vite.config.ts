
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],

  resolve: {
    alias: [
      {
        find: /^html2canvas$/,
        replacement: "html2canvas-pro",
      },
    ],
  },

  optimizeDeps: {
    include: ["html2canvas-pro"],
  },

  server: {
    proxy: {
      "/api": {
        target: "http://localhost:3001",
        changeOrigin: true,
      },
    },
  },
});
