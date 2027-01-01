import { defineConfig } from "vitest/config";

export default defineConfig({
  build: {
    lib: {
      entry: "src/index.ts",
      formats: ["es", "iife"],
      name: "Floop",
      fileName: (format) => (format === "es" ? "index.js" : "floop-widget.js"),
    },
  },
  test: {
    environment: "jsdom",
  },
});
