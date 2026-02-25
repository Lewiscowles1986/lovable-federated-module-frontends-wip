/**
 * Ambient module declarations for the host shell's Module Federation exposes.
 *
 * Usage in a remote app's tsconfig.json:
 *   "types": ["@host-shell/types/host-modules"]
 *
 * Or add a triple-slash reference:
 *   /// <reference types="@host-shell/types/host-modules" />
 */

declare module "./host_shell/ui" {
  // Re-exports every shadcn/ui component from the host shell.
  // The full list includes: Accordion, Alert, AlertDialog, AspectRatio, Avatar,
  // Badge, Breadcrumb, Button, Calendar, Card, Carousel, Chart, Checkbox,
  // Collapsible, Command, ContextMenu, Dialog, Drawer, DropdownMenu, Form,
  // HoverCard, Input, InputOTP, Label, Menubar, NavigationMenu, Pagination,
  // Popover, Progress, RadioGroup, Resizable, ScrollArea, Select, Separator,
  // Sheet, Sidebar, Skeleton, Slider, SonnerToaster, Switch, Table, Tabs,
  // Textarea, Toast, Toaster, Toggle, ToggleGroup, Tooltip, useToast, toast.
  //
  // Because the actual exports are dynamic (resolved at runtime by MF),
  // we type them broadly here. For full IntelliSense, remote apps can
  // install shadcn/ui as a devDependency and alias the types.
  export const Button: any;
  export const Card: any;
  export const CardHeader: any;
  export const CardTitle: any;
  export const CardDescription: any;
  export const CardContent: any;
  export const CardFooter: any;
  export const Input: any;
  export const Label: any;
  export const Dialog: any;
  export const Select: any;
  export const Tabs: any;
  export const Skeleton: any;
  export const Badge: any;
  export const Separator: any;
  export const Tooltip: any;
  export const Toaster: any;
  export const SelectValue: any;
  export const SelectTrigger: any;
  export const SelectContent: any;
  export const SelectItem: any;
  export const TabsList: any;
  export const TabsTrigger: any;
  export const TabsContent: any;
  export const SonnerToaster: any;
  export const useToast: any;
  export const toast: any;
  // ... and all other shadcn/ui components
  const _default: any;
  export default _default;
}

declare module "./host_shell/lib/utils" {
  /** Tailwind CSS class merge utility (clsx + tailwind-merge). */
  export function cn(...inputs: Array<string | undefined | null | false | Record<string, boolean>>): string;
}
