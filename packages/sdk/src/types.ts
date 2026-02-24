import { SharedConfig, ShareStrategy } from '@module-federation/runtime/types';
import type { sharePlugin } from '@module-federation/sdk';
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
  /**
   * Remotes this app consumes. Typically includes the host shell.
   * @example
   * ```ts
   * remotes: {
   *   host_shell: {
   *     type: "module",
   *     name: "host_shell",
   *     entry: "http://localhost:8080/remoteEntry.js",
   *   },
   * }
   * ```
   */
  remotes?: Record<string, { type: string; name: string; entry: string }>;
  /**
   * Configure type generation/consumption for Module Federation.
   * Set to `true` to enable defaults, or pass an object for fine control.
   * @see https://module-federation.io/configure/dts
   */
  dev?: boolean | PluginDevOptions;
  dts?: boolean | PluginDtsOptions;
}
export interface ShareItem {
    name: string;
    version: string | undefined;
    scope: string;
    from: string;
    shareConfig: SharedConfig & sharePlugin.SharedConfig;
}
export interface NormalizedShared {
    [key: string]: ShareItem;
}
export interface RemoteObjectConfig {
    type?: string;
    name: string;
    entry: string;
    entryGlobalName?: string;
    shareScope?: string;
}
interface ManifestOptions {
    filePath?: string;
    disableAssetsAnalyze?: boolean;
    fileName?: string;
}
interface PluginDevOptions {
    disableLiveReload?: boolean;
    disableHotTypesReload?: boolean;
    disableDynamicRemoteTypeHints?: boolean;
}
type HostInitInjectLocationOptions = 'entry' | 'html';
export type ModuleFederationOptions = {
    exposes?: Record<string, string | {
        import: string;
    }> | undefined;
    filename?: string;
    library?: any;
    name: string;
    remotes?: Record<string, string | RemoteObjectConfig> | undefined;
    runtime?: any;
    shareScope?: string;
    /**
     * Override the public path used for remote entries
     * Defaults to Vite's base config or "auto" if base is empty
     */
    publicPath?: string;
    /**
     * Controls whether all CSS assets from the bundle should be added to every exposed module.
     * When false (default), the plugin will not process any CSS assets.
     * When true, all CSS assets are bundled into every exposed module.
     */
    bundleAllCSS?: boolean;
    shared?: string[] | Record<string, string | {
        name?: string;
        version?: string;
        shareScope?: string;
        singleton?: boolean;
        requiredVersion?: string;
        strictVersion?: boolean;
        import?: sharePlugin.SharedConfig['import'];
    }> | undefined;
    runtimePlugins?: Array<string | [string, Record<string, unknown>]>;
    getPublicPath?: string;
    implementation?: string;
    manifest?: ManifestOptions | boolean;
    dev?: boolean | PluginDevOptions;
    dts?: boolean | PluginDtsOptions;
    shareStrategy?: ShareStrategy;
    ignoreOrigin?: boolean;
    virtualModuleDir?: string;
    hostInitInjectLocation?: HostInitInjectLocationOptions;
    /**
     * Timeout for parsing modules in seconds.
     * Defaults to 10 seconds.
     */
    moduleParseTimeout?: number;
    /**
     * Allows generate additional remoteEntry file for "var" host environment
     */
    varFilename?: string;
};
interface RemoteTypeUrl {
    alias?: string;
    api: string;
    zip: string;
}
interface RemoteTypeUrls {
    [remoteName: string]: RemoteTypeUrl;
}
interface PluginDtsOptions {
    generateTypes?: boolean | DtsRemoteOptions;
    consumeTypes?: boolean | DtsHostOptions;
    tsConfigPath?: string;
    extraOptions?: Record<string, unknown>;
    implementation?: string;
    cwd?: string;
    displayErrorInTerminal?: boolean;
}
interface DtsRemoteOptions {
    tsConfigPath?: string;
    typesFolder?: string;
    compiledTypesFolder?: string;
    deleteTypesFolder?: boolean;
    additionalFilesToCompile?: string[];
    compilerInstance?: 'tsc' | 'vue-tsc' | 'tspc' | string;
    compileInChildProcess?: boolean;
    generateAPITypes?: boolean;
    extractThirdParty?: boolean | {
        exclude?: Array<string | RegExp>;
    };
    extractRemoteTypes?: boolean;
    abortOnError?: boolean;
    deleteTsConfig?: boolean;
}
interface DtsHostOptions {
    typesFolder?: string;
    abortOnError?: boolean;
    remoteTypesFolder?: string;
    deleteTypesFolder?: boolean;
    maxRetries?: number;
    consumeAPITypes?: boolean;
    runtimePkgs?: string[];
    remoteTypeUrls?: (() => Promise<RemoteTypeUrls>) | RemoteTypeUrls;
    timeout?: number;
    family?: 4 | 6;
    typesOnBuild?: boolean;
}