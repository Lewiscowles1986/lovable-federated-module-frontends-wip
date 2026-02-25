/// <reference types="vite/client" />

// Ambient declarations so TypeScript can resolve host_shell/* imports
// used by example remote apps compiled within the monorepo.
// At runtime, Vite aliases (vite.config.ts) resolve these to actual source.
declare module "./host_shell/ui" {
  export * from "@/components/ui/index";
}

declare module "./host_shell/lib/utils" {
  export { cn } from "@/lib/utils";
}
