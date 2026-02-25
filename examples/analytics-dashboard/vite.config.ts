import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { federation } from "@module-federation/vite";
import { createFederationConfig } from "@host-shell/sdk";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => ({
  publicPath: "http://127.0.0.1:5174/",
  plugins: [
    react(),
    federation(
      createFederationConfig({
        name: "analytics_dashboard",
        exposes: {
          "./App": "./src/App.tsx",
        },
        remotes: {
          host_shell: {
            type: "module",
            name: "host_shell",
            entry: "http://localhost:8080/remoteEntry.js",
          },
        },
        dts: true,
      })
    ),
  ],
  server: { port: 5174 },
  build: {
    target: "chrome89", rollupOptions: {
      external: ['@host-shell/sdk'],
    },
  },
}));
