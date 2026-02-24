/**
 * Options for `defineRemoteApp`.
 */
export interface DefineRemoteAppOptions {
  /** Unique name for this remote (used as MF remote name). Must be a valid JS identifier. */
  name: string;
  /** The module path to expose, e.g. `"./App"`. Defaults to `"./App"`. */
  exposedModule?: string;
  /** The source file that the exposed module points to, e.g. `"./src/App.tsx"`. */
  entryFile: string;
  /** Display metadata for the host shell's app catalogue. */
  metadata?: {
    displayName?: string;
    description?: string;
    /** Lucide icon name. */
    icon?: string;
  };
}

/**
 * Options for `createFederationConfig`.
 */
export interface FederationConfigOptions {
  /** Unique name for this remote. Must be a valid JS identifier. */
  name: string;
  /** Map of exposed module paths to source files. */
  exposes: Record<string, string>;
  /** 
   * Additional shared dependencies beyond the defaults.
   * Defaults already include: react, react-dom, react-router-dom,
   * @tanstack/react-query, react-hook-form, sonner, next-themes.
   */
  additionalShared?: Record<string, { singleton?: boolean; requiredVersion?: string }>;
}
