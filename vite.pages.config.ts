import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

const root = fileURLToPath(new URL("./pages", import.meta.url));
const src = fileURLToPath(new URL("./src", import.meta.url));
const outDir = fileURLToPath(new URL("./dist-pages", import.meta.url));

export default defineConfig({
  root,
  base: "/entre/",
  plugins: [react(), tailwindcss()],
  resolve: { alias: { "@": src } },
  build: { outDir, emptyOutDir: true },
});
