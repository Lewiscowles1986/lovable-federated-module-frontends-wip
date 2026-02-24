import type { ComponentType } from "react";

/**
 * State returned by the `useFederatedApp` hook in the host shell.
 */
export interface FederatedAppState {
  /** The resolved React component, or null while loading / on error. */
  Component: ComponentType | null;
  /** Whether the module is currently being fetched and initialised. */
  loading: boolean;
  /** Human-readable error string, or null on success. */
  error: string | null;
}

/**
 * Configuration object a remote app provides when registering with the host.
 */
export interface RemoteAppConfig {
  /** Unique identifier for this remote. */
  name: string;
  /** Module Federation remote entry URL (absolute or relative). */
  remoteEntryUrl: string;
  /** The exposed module path (e.g. `"./App"`). */
  exposedModule: string;
  /** Optional metadata for the app catalogue. */
  metadata?: {
    displayName?: string;
    description?: string;
    icon?: string;
  };
}
