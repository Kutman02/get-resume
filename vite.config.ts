import { fileURLToPath, URL } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react-swc";
import { VitePWA } from "vite-plugin-pwa";
import { defineConfig } from "vitest/config";

// base: "./" вместе с HashRouter позволяет выложить папку dist
// на любой статический хостинг, в том числе в подпапку, без настройки сервера.
export default defineConfig({
  base: "./",
  test: { environment: "happy-dom" },
  resolve: {
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["icon.svg", "apple-touch-icon.png"],
      manifest: {
        name: "Get Resume from KutSoft",
        short_name: "Get Resume",
        description: "Каалаган кесипке резюме. Резюме для любой профессии",
        lang: "ru",
        display: "standalone",
        start_url: "./",
        scope: "./",
        background_color: "#dfe6e8",
        theme_color: "#0b3a44",
        icons: [
          { src: "icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "icon-512.png", sizes: "512x512", type: "image/png" },
          { src: "icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
        ],
      },
      workbox: {
        // Шрифты и модули PDF и Word нужны и без интернета, поэтому кешируем их сразу.
        globPatterns: ["**/*.{js,css,html,svg,png,woff2,ttf}"],
        maximumFileSizeToCacheInBytes: 4 * 1024 * 1024,
      },
    }),
  ],
});
