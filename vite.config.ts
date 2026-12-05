import { defineConfig, type ViteDevServer, type Connect } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import fs from "fs";
import type { IncomingMessage, ServerResponse } from "http";

// Dev server middleware to serve dynamic PHP API endpoints from cached site data
const phpApiDevPlugin = () => ({
  name: "php-api-dev-server",
  configureServer(server: ViteDevServer) {
    server.middlewares.use((req: IncomingMessage, res: ServerResponse, next: Connect.NextFunction) => {
      const url = req.url || "";
      if (url.startsWith("/api/site-data.php") || url.startsWith("/api/site-data")) {
        const cachePath = path.resolve(__dirname, "backend/cache/site-data.json");
        if (fs.existsSync(cachePath)) {
          res.setHeader("Content-Type", "application/json; charset=utf-8");
          res.setHeader("Access-Control-Allow-Origin", "*");
          res.end(fs.readFileSync(cachePath));
          return;
        }
      } else if (url.startsWith("/api/blog.php") || url.startsWith("/api/blog")) {
        const cachePath = path.resolve(__dirname, "backend/cache/site-data.json");
        if (fs.existsSync(cachePath)) {
          const cacheData = JSON.parse(fs.readFileSync(cachePath, "utf-8"));
          res.setHeader("Content-Type", "application/json; charset=utf-8");
          res.setHeader("Access-Control-Allow-Origin", "*");
          res.end(JSON.stringify({ success: true, posts: cacheData.recent_blog || [] }));
          return;
        }
      }
      next();
    });
  },
});

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    phpApiDevPlugin(),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          "react-vendor": ["react", "react-dom", "react-router-dom"],
          "motion-vendor": ["framer-motion"],
          "ui-vendor": ["lucide-react", "@tanstack/react-query", "sonner"],
        },
      },
    },
  },
});
