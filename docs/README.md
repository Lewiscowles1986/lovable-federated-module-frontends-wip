# Host Shell — Micro-Frontend Documentation

Welcome to the host-shell micro-frontend ecosystem. This documentation covers everything you need to build, deploy, and register a federated remote app that plugs into the host shell.

## Contents

| Document | Description |
|---|---|
| [Architecture Overview](./architecture.md) | How the system works, shared dependencies, and design decisions |
| [Creating a Remote App](./creating-a-remote-app.md) | Step-by-step guide to scaffold, build, and register a remote |
| [API Reference](./api-reference.md) | Registry API endpoints, SDK functions, and type definitions |
| [Styling & Theming](./styling-and-theming.md) | How to consume the host's UI components and design tokens |

## Quick Start

```bash
# 1. Scaffold a new Vite + React project
npm create vite@latest my-remote -- --template react-ts

# 2. Install the SDK and types
npm install @host-shell/types @host-shell/sdk

# 3. Install Module Federation
npm install -D @module-federation/vite

# 4. Configure vite.config.ts (see Creating a Remote App)

# 5. Build and deploy your remoteEntry.js

# 6. Register via the host shell's API or UI
```

See [Creating a Remote App](./creating-a-remote-app.md) for the full walkthrough.
