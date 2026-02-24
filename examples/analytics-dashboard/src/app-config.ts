// examples/analytics-dashboard/src/app-config.ts
// This file demonstrates how a remote app author would define their app config
// using the @host-shell/sdk package.

// In a standalone project you'd import from the npm package:
//   import { defineRemoteApp } from "@host-shell/sdk";
//
// For this monorepo example, the config is defined inline:

export const appConfig = {
  name: "analytics_dashboard",
  remoteEntryUrl: "/remotes/analytics-dashboard/remoteEntry.js",
  exposedModule: "./App",
  metadata: {
    displayName: "Analytics Dashboard",
    description: "Charts, trends, and traffic analytics",
    icon: "BarChart3",
  },
};
