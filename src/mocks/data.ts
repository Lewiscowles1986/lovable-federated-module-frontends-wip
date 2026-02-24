import { RemoteApp, RemoteManifest } from "@/types/app-registry";

export const mockApps: RemoteApp[] = [
  {
    id: "dashboard-widget",
    name: "Dashboard Widget",
    description: "Real-time metrics and KPI dashboard",
    icon: "LayoutDashboard",
    remoteEntryUrl: "/remotes/dashboard-widget/remoteEntry.js",
    exposedModule: "./Widget",
    status: "available",
  },
  {
    id: "settings-panel",
    name: "Settings Panel",
    description: "Application configuration and preferences",
    icon: "Settings",
    remoteEntryUrl: "/remotes/settings-panel/remoteEntry.js",
    exposedModule: "./Panel",
    status: "available",
  },
  {
    id: "user-profile",
    name: "User Profile",
    description: "User account management and profile editor",
    icon: "UserCircle",
    remoteEntryUrl: "/remotes/user-profile/remoteEntry.js",
    exposedModule: "./Profile",
    status: "available",
  },
  {
    id: "analytics-dashboard",
    name: "Analytics Dashboard",
    description: "Charts, trends, and traffic analytics",
    icon: "BarChart3",
    remoteEntryUrl: "/remotes/analytics-dashboard/remoteEntry.js",
    exposedModule: "./App",
    status: "available",
  },
];

export const mockManifests: Record<string, RemoteManifest> = {
  "dashboard-widget": {
    id: "dashboard-widget",
    name: "dashboard_widget",
    remoteEntry: "/remotes/dashboard-widget/remoteEntry.js",
    exposedModules: { "./Widget": "./src/Widget.tsx" },
    shared: ["react", "react-dom", "react-router-dom"],
  },
  "settings-panel": {
    id: "settings-panel",
    name: "settings_panel",
    remoteEntry: "/remotes/settings-panel/remoteEntry.js",
    exposedModules: { "./Panel": "./src/Panel.tsx" },
    shared: ["react", "react-dom", "react-router-dom"],
  },
  "user-profile": {
    id: "user-profile",
    name: "user_profile",
    remoteEntry: "/remotes/user-profile/remoteEntry.js",
    exposedModules: { "./Profile": "./src/Profile.tsx" },
    shared: ["react", "react-dom", "react-router-dom"],
  },
  "analytics-dashboard": {
    id: "analytics-dashboard",
    name: "analytics_dashboard",
    remoteEntry: "/remotes/analytics-dashboard/remoteEntry.js",
    exposedModules: { "./App": "./src/App.tsx" },
    shared: ["react", "react-dom", "react-router-dom"],
  },
};
