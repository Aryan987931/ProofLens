import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Use relative paths so the build also works on GitHub Pages
  base: "./",
  server: { proxy: { "/api": "http://localhost:8000" } },
});
