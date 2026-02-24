import type { RemoteAppConfig } from "@host-shell/types";
import type { DefineRemoteAppOptions } from "./types";

/**
 * Helper to create a well-typed `RemoteAppConfig` for registering
 * your remote app with the host shell's registry API.
 *
 * @example
 * ```ts
 * import { defineRemoteApp } from "@host-shell/sdk";
 *
 * export const appConfig = defineRemoteApp({
 *   name: "my_analytics",
 *   entryFile: "./src/App.tsx",
 *   metadata: {
 *     displayName: "Analytics Dashboard",
 *     description: "Real-time analytics and reporting",
 *     icon: "BarChart3",
 *   },
 * });
 * ```
 */
export function defineRemoteApp(options: DefineRemoteAppOptions): RemoteAppConfig {
  return {
    name: options.name,
    remoteEntryUrl: `/remotes/${options.name}/remoteEntry.js`,
    exposedModule: options.exposedModule ?? "./App",
    metadata: options.metadata,
  };
}
