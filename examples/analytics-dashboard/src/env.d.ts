/// <reference types="vite/client" />

/**
 * Ambient module declarations for the host shell's Module Federation exposes.
 * In a real polyrepo setup, install @host-shell/types and reference its
 * host-modules.d.ts instead of duplicating these declarations.
 */

declare module "host_shell/ui" {
  import type { ComponentType } from "react";

  // All shadcn/ui components exposed by the host shell
  export const Button: ComponentType<any>;
  export const Card: ComponentType<any>;
  export const CardHeader: ComponentType<any>;
  export const CardTitle: ComponentType<any>;
  export const CardDescription: ComponentType<any>;
  export const CardContent: ComponentType<any>;
  export const CardFooter: ComponentType<any>;
  export const Badge: ComponentType<any>;
  export const Input: ComponentType<any>;
  export const Label: ComponentType<any>;
  export const Separator: ComponentType<any>;
  export const Tabs: ComponentType<any>;
  export const TabsContent: ComponentType<any>;
  export const TabsList: ComponentType<any>;
  export const TabsTrigger: ComponentType<any>;
  export const Select: ComponentType<any>;
  export const SelectContent: ComponentType<any>;
  export const SelectItem: ComponentType<any>;
  export const SelectTrigger: ComponentType<any>;
  export const SelectValue: ComponentType<any>;
  export const Dialog: ComponentType<any>;
  export const Skeleton: ComponentType<any>;
  export const Tooltip: ComponentType<any>;
  export const Toaster: ComponentType<any>;
  export const SonnerToaster: ComponentType<any>;
  export const useToast: any;
  export const toast: any;
  // ... and all other shadcn/ui components
  const _default: any;
  export default _default;
}

declare module "host_shell/lib/utils" {
  export function cn(
    ...inputs: Array<string | undefined | null | false | Record<string, boolean>>
  ): string;
}
