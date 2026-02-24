# Architecture Overview

## System Design

The host shell is a React + Vite application that acts as a **container** for independently deployed micro-frontend apps. It uses [Module Federation 2.0](https://module-federation.io/) (`@module-federation/vite`) to load remote apps at runtime.

```
┌─────────────────────────────────────────────────┐
│                  Host Shell                      │
│  ┌──────────┐  ┌─────────────────────────────┐  │
│  │ Sidebar  │  │        Main Content         │  │
│  │          │  │                             │  │
│  │ App 1 ←──┤  │  ┌─────────────────────┐   │  │
│  │ App 2    │  │  │   Remote App (MF)   │   │  │
│  │ App 3    │  │  │   Loaded at runtime │   │  │
│  │ + Add    │  │  └─────────────────────┘   │  │
│  └──────────┘  └─────────────────────────────┘  │
└─────────────────────────────────────────────────┘
```

## How Module Federation Works Here

1. **Host exposes shared UI** — The host shell exposes `host_shell/ui` (all shadcn/ui components) and `host_shell/lib/utils` (the `cn()` class-merge utility) so remotes can render with the same design system.

2. **Remotes are discovered at runtime** — The `remotes: {}` config is intentionally empty. Instead, the host fetches app metadata from a registry API (`GET /api/apps`) and loads remotes dynamically using their `remoteEntryUrl`.

3. **Shared singletons prevent duplication** — Critical libraries are configured as singletons so that React context, router state, query caches, and theme state are shared across the host and all remotes:

| Library | Why singleton? |
|---|---|
| `react` / `react-dom` | Single React tree, shared hooks |
| `react-router-dom` | Shared routing context |
| `@tanstack/react-query` | Shared query cache |
| `react-hook-form` | Shared form context |
| `sonner` | Global toast notifications |
| `next-themes` | Consistent theme across all apps |

## Package Structure

```
├── packages/
│   ├── types/          # @host-shell/types — shared TypeScript types
│   │   └── src/
│   │       ├── app-registry.ts    # RemoteApp, RemoteManifest
│   │       ├── federation.ts      # FederatedAppState, RemoteAppConfig
│   │       ├── host-ui.ts         # Type helpers for host UI
│   │       └── host-modules.d.ts  # Ambient module declarations
│   └── sdk/            # @host-shell/sdk — helpers for remote authors
│       └── src/
│           ├── define-remote-app.ts      # App registration helper
│           └── create-federation-config.ts # Vite config factory
├── src/                # Host shell application
├── docs/               # This documentation
└── vite.config.ts      # Host shell Vite + MF config
```

## Monorepo vs. Polyrepo

The packages support **both** workflows:

- **Monorepo**: Use npm workspaces. Add `"workspaces": ["packages/*"]` to the root `package.json`. Packages resolve via symlinks during development.
- **Polyrepo**: Publish `@host-shell/types` and `@host-shell/sdk` to npm (or a private registry). Remote apps install them as regular dependencies.

Remote apps are always deployed independently — they produce a `remoteEntry.js` that the host loads at runtime. The packages are development-time dependencies only.

## Registry API

The host shell discovers remote apps via a simple REST API (currently mocked with MSW):

| Endpoint | Method | Description |
|---|---|---|
| `/api/apps` | GET | List all registered apps |
| `/api/apps/:id/manifest` | GET | Get MF manifest for a specific app |
| `/api/apps` | POST | Register a new app |

In production, replace the MSW handlers with a real backend. The API contract is defined by the `RemoteApp` and `RemoteManifest` types in `@host-shell/types`.
