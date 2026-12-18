import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// GitHub Pages serves a project site at https://<user>.github.io/<repo>/,
// so assets need that prefix. Set BASE_PATH=/ when deploying to a custom domain.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: process.env.BASE_PATH ?? "/portfolio/",
});
