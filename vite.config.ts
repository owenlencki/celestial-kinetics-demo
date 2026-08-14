import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

export default defineConfig(({ isSsrBuild }) => ({
  base: process.env.SITE_BASE || "/",
  plugins: [react()],
  appType: "spa",
  build: isSsrBuild
    ? {
        cssCodeSplit: true,
        rollupOptions: {
          output: { entryFileNames: "entry-server.js" },
        },
      }
    : {
        cssCodeSplit: true,
        rollupOptions: {
          output: {
            manualChunks: {
              react: ["react", "react-dom"],
              icons: ["lucide-react"],
            },
          },
        },
      },
}));
