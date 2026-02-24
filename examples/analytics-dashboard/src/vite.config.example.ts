// examples/analytics-dashboard/src/vite.config.example.ts
// This is a reference vite.config.ts showing how a standalone remote would configure MF.
// It is NOT used by the monorepo build — the host loads this component via mock registry.

/*
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { federation } from "@module-federation/vite";
import { createFederationConfig } from "@host-shell/sdk";

export default defineConfig({
  plugins: [
    react(),
    federation(
      createFederationConfig({
        name: "analytics_dashboard",
        exposes: {
          "./App": "./src/App.tsx",
        },
      })
    ),
  ],
  server: { port: 5174 },
  build: { target: "chrome89" },
});
*/
