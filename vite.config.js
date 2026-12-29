import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  // Relative paths, so dist/ works from any folder of the hosting.
  base: "./",
  plugins: [react()],
});
