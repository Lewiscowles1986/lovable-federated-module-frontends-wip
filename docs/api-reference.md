# API Reference

## Registry REST API

### `GET /api/apps`

Returns all registered remote apps.

**Response** `200 OK`
```json
[
  {
    "id": "dashboard-widget",
    "name": "Dashboard Widget",
    "description": "Real-time metrics and KPI dashboard",
    "icon": "LayoutDashboard",
    "remoteEntryUrl": "/remotes/dashboard-widget/remoteEntry.js",
    "exposedModule": "./Widget",
    "status": "available"
  }
]
```

Type: `RemoteApp[]` from `@host-shell/types`

---

### `GET /api/apps/:id/manifest`

Returns the Module Federation manifest for a specific app.

**Response** `200 OK`
```json
{
  "id": "dashboard-widget",
  "name": "dashboard_widget",
  "remoteEntry": "/remotes/dashboard-widget/remoteEntry.js",
  "exposedModules": { "./Widget": "./src/Widget.tsx" },
  "shared": ["react", "react-dom", "react-router-dom"]
}
```

Type: `RemoteManifest` from `@host-shell/types`

**Response** `404 Not Found` — App ID not found.

---

### `POST /api/apps`

Register a new remote app.

**Request body** (partial `RemoteApp`):
```json
{
  "id": "my-app",
  "name": "My App",
  "description": "Description",
  "icon": "Box",
  "remoteEntryUrl": "https://cdn.example.com/remoteEntry.js",
  "exposedModule": "./App"
}
```

**Response** `201 Created` — Returns the full `RemoteApp` object.

---

## SDK Functions

### `defineRemoteApp(options)`

Creates a `RemoteAppConfig` for registering with the host.

```ts
import { defineRemoteApp } from "@host-shell/sdk";

const config = defineRemoteApp({
  name: "my_app",
  entryFile: "./src/App.tsx",
  exposedModule: "./App", // optional, defaults to "./App"
  metadata: {
    displayName: "My App",
    description: "A great app",
    icon: "Star",
  },
});
```

---

### `createFederationConfig(options)`

Creates a Module Federation configuration object for use in `vite.config.ts`.

```ts
import { createFederationConfig } from "@host-shell/sdk";

const mfConfig = createFederationConfig({
  name: "my_app",
  exposes: { "./App": "./src/App.tsx" },
  additionalShared: {
    "chart.js": { singleton: true, requiredVersion: "^4.0.0" },
  },
});
```

**Default shared dependencies** (always included):
- `react` ^18.3.1
- `react-dom` ^18.3.1
- `react-router-dom` ^6.30.1
- `@tanstack/react-query` ^5.83.0
- `react-hook-form` ^7.61.1
- `sonner` ^1.7.4
- `next-themes` ^0.3.0

---

## TypeScript Types

All types are exported from `@host-shell/types`:

| Type | Description |
|---|---|
| `RemoteApp` | App metadata as stored in the registry |
| `RemoteManifest` | MF manifest returned by the registry API |
| `RemoteAppConfig` | Config object for registering a remote |
| `FederatedAppState` | State shape returned by `useFederatedApp` hook |
| `CnFn` | Type of the `cn()` utility function |

### Ambient Module Declarations

Add to your `tsconfig.json`:
```json
{ "compilerOptions": { "types": ["@host-shell/types/src/host-modules"] } }
```

This provides type declarations for:
- `host_shell/ui` — All shadcn/ui components
- `host_shell/lib/utils` — The `cn()` utility
