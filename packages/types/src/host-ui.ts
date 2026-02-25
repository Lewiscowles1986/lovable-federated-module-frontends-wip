/**
 * Type-level description of what the host shell exposes via Module Federation.
 *
 * Remote apps can reference these types for autocomplete / type-checking
 * when importing from `"./host_shell/ui"` or `"./host_shell/lib/utils"`.
 *
 * At runtime the actual modules are resolved by Module Federation;
 * these types exist only for the TypeScript compiler.
 */

/**
 * Re-export the `cn` utility type so remote apps can type-check their usage.
 */
export type CnFn = (...inputs: Array<string | undefined | null | false | Record<string, boolean>>) => string;

/**
 * Ambient module declarations for use in remote apps.
 * Remote authors should add `/// <reference types="@host-shell/types/host-modules" />`
 * or include `@host-shell/types` in their tsconfig `types` array.
 */
// See host-modules.d.ts for the ambient declarations.
