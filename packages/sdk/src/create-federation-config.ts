import type { FederationConfigOptions, ModuleFederationOptions } from "./types";

/**
 * Default shared dependencies that must be singletons to avoid
 * context / state duplication between the host and remote apps.
 */
const DEFAULT_SHARED: Record<string, { singleton: boolean; requiredVersion: string }> = {
  react: { singleton: true, requiredVersion: "^18.3.1" },
  "react-dom": { singleton: true, requiredVersion: "^18.3.1" },
  "react-router-dom": { singleton: true, requiredVersion: "^6.30.1" },
  "@tanstack/react-query": { singleton: true, requiredVersion: "^5.83.0" },
  "react-hook-form": { singleton: true, requiredVersion: "^7.61.1" },
  sonner: { singleton: true, requiredVersion: "^1.7.4" },
  "next-themes": { singleton: true, requiredVersion: "^0.3.0" },
};

/**
 * Creates a Module Federation configuration object for a remote app.
 * Use this in your `vite.config.ts` with `@module-federation/vite`.
 *
 * @example
 * ```ts
 * // vite.config.ts
 * import { federation } from "@module-federation/vite";
 * import { createFederationConfig } from "@host-shell/sdk";
 *
 * export default defineConfig({
 *   plugins: [
 *     react(),
 *     federation(createFederationConfig({
 *       name: "my_analytics",
 *       exposes: {
 *         "./App": "./src/App.tsx",
 *       },
 *     })),
 *   ],
 * });
 * ```
 */
export function createFederationConfig(options: FederationConfigOptions): ModuleFederationOptions {
  const config: Partial<ModuleFederationOptions> = {
    name: options.name,
    filename: "remoteEntry.js",
    exposes: options.exposes,
    shared: {
      ...DEFAULT_SHARED,
      ...options.additionalShared,
    },
  };

  if (options.remotes) {
    config.remotes = options.remotes;
  }

  if (options.dts !== undefined) {
    config.dts = options.dts === true ? true : options.dts;
  }

  return config as ModuleFederationOptions;
}
