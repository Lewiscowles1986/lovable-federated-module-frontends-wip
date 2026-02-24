# Analytics Dashboard — Example Remote App

This is a sample federated remote app that demonstrates how third-party developers can build micro-frontends for the host shell.

## What it shows

- Importing UI components from `host_shell/ui` (simulated via the host's component library)
- Using the host's design tokens and theming
- Proper Module Federation configuration via `@host-shell/sdk`
- Registration with the host shell's app registry

## In this monorepo

Because this example lives inside the host shell's repo, the component is also imported directly by the mock module registry (in `src/hooks/use-federated-app.tsx`). In a real deployment, it would be built separately and loaded via its `remoteEntry.js`.

## Standalone usage

```bash
cd examples/analytics-dashboard
npm install
npm run dev     # local dev server on :5174
npm run build   # produces dist/remoteEntry.js
```
