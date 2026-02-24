import { defineRemoteApp } from "@host-shell/sdk";

export const appConfig = defineRemoteApp({
  name: "analytics_dashboard",
  entryFile: "./src/App.tsx",
  exposedModule: "./App",
  metadata: {
    displayName: "Analytics Dashboard",
    description: "Charts, trends, and traffic analytics",
    icon: "BarChart3",
  },
});
