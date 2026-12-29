import { resolve } from "node:path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Relative paths, so dist/ works from any folder of the hosting.
  base: "./",
  plugins: [react()],
  build: {
    rollupOptions: {
      // One HTML file per page, so the hosting needs no redirect rules.
      input: {
        home: resolve(import.meta.dirname, "index.html"),
        projects: resolve(import.meta.dirname, "projects/index.html"),
      },
    },
  },
});
