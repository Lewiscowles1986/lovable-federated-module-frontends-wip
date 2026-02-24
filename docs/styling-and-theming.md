# Styling & Theming

## Design System

The host shell uses [shadcn/ui](https://ui.shadcn.com/) with Tailwind CSS and HSL-based design tokens. Remote apps can achieve visual consistency by consuming the host's components via Module Federation.

## Using Host UI Components

Import directly from the host at runtime:

```tsx
import { Button, Card, Input } from "host_shell/ui";
import { cn } from "host_shell/lib/utils";

function MyComponent() {
  return (
    <Card>
      <Input placeholder="Search..." />
      <Button className={cn("mt-2")}>Submit</Button>
    </Card>
  );
}
```

These components are resolved at runtime by Module Federation — they are **not** bundled into your remote. This means:
- Zero duplication of UI code
- Automatic theme consistency (dark/light mode, colors, spacing)
- Smaller remote bundle sizes

## Tailwind CSS in Remote Apps

If your remote uses Tailwind CSS (recommended), configure it to use the same design tokens as the host. Copy the host's CSS custom properties into your own `index.css`:

```css
:root {
  --background: 0 0% 100%;
  --foreground: 222.2 84% 4.9%;
  --primary: 222.2 47.4% 11.2%;
  --primary-foreground: 210 40% 98%;
  /* ... copy from the host's index.css */
}

.dark {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  /* ... */
}
```

This ensures that even custom components you build with Tailwind will match the host's palette.

## Custom Components Alongside Host UI

You can mix host components with your own:

```tsx
import { Card, CardContent } from "host_shell/ui";
import { cn } from "host_shell/lib/utils";
import { MyCustomChart } from "./MyCustomChart";

export default function Dashboard() {
  return (
    <div className={cn("grid gap-4 md:grid-cols-2")}>
      <Card>
        <CardContent className="pt-6">
          <MyCustomChart />
        </CardContent>
      </Card>
    </div>
  );
}
```

## Fonts

The host shell loads its fonts globally. Since your remote renders inside the host's DOM, you automatically inherit the host's font stack. No additional font configuration is needed.

## Theme Switching

The host uses `next-themes` (shared as a singleton). If your remote needs to react to theme changes:

```tsx
import { useTheme } from "next-themes";

function ThemeAwareComponent() {
  const { theme } = useTheme();
  // theme is "light" | "dark" | "system"
}
```

Because `next-themes` is a shared singleton, this hook reads from the same theme context as the host shell.
