import { defineConfig } from "vite";
import checker from "vite-plugin-checker";
import react from "@vitejs/plugin-react";
import { analyzer } from "vite-bundle-analyzer";
import viteCompression from "vite-plugin-compression";

export default defineConfig({
  plugins: [
    checker({ typescript: true }),
    react(),
    analyzer({ analyzerMode: "static", openAnalyzer: false }),
    // Generate .gz files
    viteCompression({ algorithm: "gzip" }),
    // Generate .br files
    viteCompression({ algorithm: "brotliCompress", ext: ".br" }),
  ],
  build: {
    assetsDir: "",
    rollupOptions: {
      output: {
        entryFileNames: "index.js",
      },
    },
  },
});
