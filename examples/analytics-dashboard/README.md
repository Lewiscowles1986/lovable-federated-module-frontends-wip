# Analytics Dashboard — Example Remote App

A fully buildable federated remote app demonstrating how third-party developers build micro-frontends for the host shell.

## Project structure

```
examples/analytics-dashboard/
├── index.html              # Vite entry point (standalone dev)
├── package.json            # Dependencies & scripts
├── tsconfig.json           # TypeScript config
├── vite.config.ts          # Vite + Module Federation config
└── src/
    ├── main.tsx            # Standalone dev entry (not used when federated)
    ├── App.tsx             # Exposed module — imports from host_shell/ui
    ├── app-config.ts       # defineRemoteApp() registration config
    └── env.d.ts            # Ambient types for host_shell/* modules
```

## How it works

- **`App.tsx`** imports UI components from `host_shell/ui` — at runtime these are resolved by Module Federation from the host shell's `remoteEntry.js`.
- **`env.d.ts`** provides TypeScript declarations for those federated imports. In a real polyrepo, you'd install `@host-shell/types` and reference its ambient declarations instead.
- **`vite.config.ts`** uses `createFederationConfig()` from `@host-shell/sdk` to generate the Module Federation plugin config.
- **`app-config.ts`** uses `defineRemoteApp()` from `@host-shell/sdk` to produce the registration payload for the host's app registry API.

## Standalone development

```bash
cd examples/analytics-dashboard
npm install
npm run dev       # Dev server on :5174
npm run build     # Produces dist/remoteEntry.js
npm run typecheck # Type-check without emitting
```

> **Note:** Standalone dev mode renders `main.tsx`, which mounts the component directly. The federated imports from `host_shell/ui` will fail unless the host is also running. For local development against the host, start both the host (`npm run dev` in the root) and this remote, then register the remote via the host's Add App dialog.

## Monorepo usage

Within this monorepo, the host shell's mock module registry imports the `AnalyticsDashboard` component directly (bypassing federation). The federated build is for standalone/deployed usage.

## Registration

Register with the host shell via `POST /api/apps`:

```json
{
  "name": "analytics_dashboard",
  "remoteEntryUrl": "https://your-cdn.com/remoteEntry.js",
  "exposedModule": "./App",
  "metadata": {
    "displayName": "Analytics Dashboard",
    "description": "Charts, trends, and traffic analytics",
    "icon": "BarChart3"
  }
}
```
