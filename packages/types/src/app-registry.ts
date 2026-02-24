/**
 * Describes a remote micro-frontend app as seen by the host shell.
 */
export interface RemoteApp {
  /** Unique identifier (used as sidebar key and route segment). */
  id: string;
  /** Human-readable display name. */
  name: string;
  /** Short description shown in the app catalogue. */
  description: string;
  /** Lucide icon name rendered in the sidebar. */
  icon: string;
  /** URL to the remote's `remoteEntry.js` produced by Module Federation. */
  remoteEntryUrl: string;
  /** The exposed module path, e.g. `"./Widget"`. */
  exposedModule: string;
  /** Lifecycle status managed by the host shell. */
  status: "available" | "loading" | "loaded" | "error";
}

/**
 * Module Federation manifest returned by the registry API.
 */
export interface RemoteManifest {
  id: string;
  name: string;
  /** URL to the remote entry file. */
  remoteEntry: string;
  /** Map of exposed module paths to source file paths. */
  exposedModules: Record<string, string>;
  /** List of shared dependency names the remote expects the host to provide. */
  shared: string[];
}
