import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { VitePWA } from "vite-plugin-pwa";

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: "autoUpdate",
      manifest: {
        name: "My FinTech Dashboard",
        short_name: "Dashboard",
        description: "Личный кабинет пользователя",
        theme_color: "#007AFF",
        background_color: "#ffffff",
        display: "standalone",
        start_url: "/",
        icons: [
          {
            src: "/images/icons/icon-192x192.png",
            sizes: "192x192",
            type: "image/png",
          },
          {
            src: "/images/icons/icon-512x512.png",
            sizes: "512x512",
            type: "image/png",
          },
        ],
        screenshots: [
          {
            src: "/images/screenshots/1.png",
            sizes: "540x720",
            type: "image/png",
            label: "Dashboard overview",
            form_factor: "narrow",
          },
          {
            src: "/images/screenshots/2.png",
            sizes: "1280x720",
            type: "image/png",
            label: "Accounts list",
            form_factor: "wide",
          },
        ],
      },
    }),
  ],
});
