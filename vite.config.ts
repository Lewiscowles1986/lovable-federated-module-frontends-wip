import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { federation } from "@module-federation/vite";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  publicPath: "http://127.0.0.1:8080/",
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [
    react(),
    federation({
      name: "host_shell",
      filename: "remoteEntry.js",
      exposes: {
        "./host_shell/ui": "./src/components/ui/index.ts",
        "./host_shell/utils": "./src/lib/utils.ts",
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
      // Auto-generate type definitions for exposed modules
      dts: {},
    }),
  ].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      // Allow the host to compile example apps that import host_shell/ui
      "./host_shell/ui": path.resolve(__dirname, "./src/components/ui/index.ts"),
      "./host_shell/lib/utils": path.resolve(__dirname, "./src/lib/utils.ts"),
    },
  },
  build: {
    target: "chrome89",
    formats: ['es']
  },
}));
