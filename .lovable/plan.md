
# Federation-Based UI Sharing

## Architecture

The host shell exposes `./ui` and `./lib/utils` via Module Federation's `exposes` config. Remote apps (like the analytics-dashboard example) declare the host as a **remote** they consume. No filesystem path aliases are used for cross-app resolution.

## Type Resolution

| Layer | Mechanism |
|-------|-----------|
| **TypeScript (auto-generated)** | Host's MF `dts: {}` config auto-generates `.d.ts` from `exposes`. Consumer's `tsconfig.json` maps `"*": ["./@mf-types/*"]` to consume them. |
| **TypeScript (fallback)** | `env.d.ts` ambient `declare module "host_shell/ui"` for when auto-gen types aren't available yet. |
| **Vite dev (monorepo)** | Host's `resolve.alias` maps `host_shell/ui` → `./src/components/ui/index.ts` so the host can compile example source directly in dev mode. |
| **Production runtime** | MF resolves `host_shell/ui` at runtime from the host's `remoteEntry.js`. |

## Key Files

- `vite.config.ts` — Host MF config with `exposes` and `dts`
- `examples/analytics-dashboard/vite.config.ts` — Example declares `host_shell` as a remote via `createFederationConfig`
- `examples/analytics-dashboard/tsconfig.json` — `@mf-types` path for auto-generated types
- `examples/analytics-dashboard/src/env.d.ts` — Fallback ambient type declarations
- `packages/sdk/src/create-federation-config.ts` — SDK factory accepting `remotes` and `dts` options

## Build Order

1. `packages/types` → 2. `packages/sdk` → 3. `examples/*` → 4. Host shell

## Remaining Work

- [ ] Verify standalone example build: `npm run build:example`
- [ ] Consider removing `env.d.ts` fallback once `@mf-types` generation is confirmed working
- [ ] Remove host `resolve.alias` for `host_shell/*` once `useFederatedApp` uses MF runtime loading instead of direct source imports
