import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";

// Web memakai base "/" agar aset tetap benar di path mana pun (deep link, Vercel).
// Build Capacitor/Electron (file://) bisa override lewat VITE_BASE=./ .
const backend = "http://127.0.0.1:8787";
const proxy = { "/api": backend, "/feed": backend };

export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: process.env.VITE_BASE ?? "/",
  server: {
    host: true,
    port: 5173,
    proxy,
  },
  preview: {
    host: true,
    port: 4173,
    proxy,
  },
});
