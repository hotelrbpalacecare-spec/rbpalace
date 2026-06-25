import { fileURLToPath, URL } from "node:url";
import EnvironmentPlugin from "vite-plugin-environment";

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import vueJsx from "@vitejs/plugin-vue-jsx";

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), vueJsx(), EnvironmentPlugin("all")],
  server: {
    port: 3000,
    proxy: {
      "/api/": {
        // target: "http://localhost:5500",
        target: "https://api.rbhotel.brandon.co.in",
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },

  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
