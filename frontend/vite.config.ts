import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      includeAssets: ["favicon.svg"],
      manifest: {
        name: "FELIX Personal AI",
        short_name: "FELIX",
        description: "Your personal AI assistant",
        theme_color: "#080b14",
        background_color: "#080b14",
        display: "standalone",
        start_url: "/",
        icons: [
          { src: "/pwa-192.svg", sizes: "192x192", type: "image/svg+xml", purpose: "any" },
          { src: "/pwa-512.svg", sizes: "512x512", type: "image/svg+xml", purpose: "any" }
        ]
      }
    })
  ],
  server: { port: 5173, strictPort: true },
  appType: "spa",
  preview: { port: 4173, strictPort: true }
});
