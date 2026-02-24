export { defineRemoteApp } from "./define-remote-app";
export { createFederationConfig } from "./create-federation-config";
export type { DefineRemoteAppOptions, FederationConfigOptions } from "./types";

// Re-export all types for convenience
export type {
  RemoteApp,
  RemoteManifest,
  RemoteAppConfig,
  FederatedAppState,
} from "@host-shell/types";
