import { defineRemoteApp } from "@host-shell/sdk";

export const appConfig = defineRemoteApp({
  name: "analytics_dashboard",
  remoteEntryUrl: "http://localhost:5174/remoteEntry.js",
  exposedModule: "./App",
  metadata: {
    displayName: "Analytics Dashboard",
    description: "Charts, trends, and traffic analytics",
    icon: "BarChart3",
  },
});
