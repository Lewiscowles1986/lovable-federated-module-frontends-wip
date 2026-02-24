import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";
import { federation } from "@module-federation/vite";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    mode === "development" && componentTagger(),
    federation({
      name: "host_shell",
      filename: "remoteEntry.js",
      exposes: {
        "./ui": "./src/components/ui/index.ts",
        "./lib/utils": "./src/lib/utils.ts",
      },
      // Remotes are loaded dynamically at runtime via the registry API,
      // so we leave this empty. The useFederatedApp hook resolves them.
      remotes: {},
      shared: {
        react: { singleton: true, requiredVersion: "^18.3.1" },
        "react-dom": { singleton: true, requiredVersion: "^18.3.1" },
        "react-router-dom": { singleton: true, requiredVersion: "^6.30.1" },
        "@tanstack/react-query": { singleton: true, requiredVersion: "^5.83.0" },
        "react-hook-form": { singleton: true, requiredVersion: "^7.61.1" },
        "sonner": { singleton: true, requiredVersion: "^1.7.4" },
        "next-themes": { singleton: true, requiredVersion: "^0.3.0" },
      },
    }),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  build: {
    target: "chrome89",
  },
}));
