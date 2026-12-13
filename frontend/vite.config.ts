import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

// Web memakai base "/" agar aset tetap benar di path mana pun (deep link, Vercel).
// Build Capacitor/Electron (file://) bisa override lewat VITE_BASE=./ .
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: process.env.VITE_BASE ?? "/",
  server: {
    host: true,
    port: 5173,
  },
});
