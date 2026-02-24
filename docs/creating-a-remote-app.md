# Creating a Remote App

This guide walks you through creating a federated remote app that integrates with the host shell.

## Prerequisites

- Node.js 18+
- npm 9+
- Basic familiarity with React, Vite, and TypeScript

## 1. Scaffold the Project

```bash
npm create vite@latest my-remote-app -- --template react-ts
cd my-remote-app
```

## 2. Install Dependencies

```bash
# SDK and types (development-time only — MF provides them at runtime)
npm install @host-shell/types @host-shell/sdk

# Module Federation plugin for Vite
npm install -D @module-federation/vite
```

## 3. Configure Module Federation

Update your `vite.config.ts`:

```ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import { federation } from "@module-federation/vite";
import { createFederationConfig } from "@host-shell/sdk";

export default defineConfig({
  plugins: [
    react(),
    federation(
      createFederationConfig({
        name: "my_remote_app",
        exposes: {
          "./App": "./src/App.tsx",
        },
        // Optional: add extra shared deps beyond the defaults
        // additionalShared: {
        //   "my-lib": { singleton: true, requiredVersion: "^1.0.0" },
        // },
      })
    ),
  ],
  build: {
    target: "chrome89",
  },
});
```

The `createFederationConfig` helper automatically configures all the singleton shared dependencies that the host shell expects.

## 4. Add TypeScript Support for Host Imports

Add the ambient module declarations to your `tsconfig.json`:

```json
{
  "compilerOptions": {
    "types": ["@host-shell/types/src/host-modules"]
  }
}
```

Or use a triple-slash reference at the top of files that import from the host:

```ts
/// <reference types="@host-shell/types/src/host-modules" />
```

Now you get type-checking for `host_shell/ui` and `host_shell/lib/utils` imports.

## 5. Build Your App Component

```tsx
// src/App.tsx
import { Button, Card, CardHeader, CardTitle, CardContent } from "host_shell/ui";
import { cn } from "host_shell/lib/utils";

export default function App() {
  return (
    <Card className={cn("max-w-lg mx-auto mt-8")}>
      <CardHeader>
        <CardTitle>My Remote App</CardTitle>
      </CardHeader>
      <CardContent>
        <p>This component is loaded via Module Federation!</p>
        <Button className="mt-4">Click me</Button>
      </CardContent>
    </Card>
  );
}
```

Using `host_shell/ui` ensures your remote app looks identical to the host shell — same design tokens, same component styles, same theme.

## 6. Define App Registration Config

```ts
// src/app-config.ts
import { defineRemoteApp } from "@host-shell/sdk";

export const appConfig = defineRemoteApp({
  name: "my_remote_app",
  entryFile: "./src/App.tsx",
  metadata: {
    displayName: "My Remote App",
    description: "A sample federated remote application",
    icon: "Sparkles", // Any lucide-react icon name
  },
});
```

## 7. Build & Deploy

```bash
npm run build
```

This produces a `dist/` directory containing your `remoteEntry.js` and chunks. Deploy these static assets to any CDN or static host. The host shell only needs the URL to your `remoteEntry.js`.

## 8. Register with the Host Shell

### Via the API

```bash
curl -X POST http://host-shell-url/api/apps \
  -H "Content-Type: application/json" \
  -d '{
    "id": "my-remote-app",
    "name": "My Remote App",
    "description": "A sample federated remote application",
    "icon": "Sparkles",
    "remoteEntryUrl": "https://cdn.example.com/my-remote-app/remoteEntry.js",
    "exposedModule": "./App"
  }'
```

### Via the Host Shell UI

Click the **"+ Add App"** button in the sidebar and fill in the registration form.

## Project Structure

```
my-remote-app/
├── src/
│   ├── App.tsx            # Your main exposed component
│   └── app-config.ts      # Registration config
├── vite.config.ts          # MF configuration
├── tsconfig.json           # With host-modules types
└── package.json
```

## Tips

- **Don't bundle shared deps** — Module Federation handles this. The host provides React, router, query client, etc. at runtime.
- **Use the host's UI components** — Import from `host_shell/ui` for visual consistency. You can also use your own components alongside them.
- **Test standalone** — Your app should also work as a standalone Vite dev server for local development. Consider a dev-mode wrapper that provides the same context the host shell would.
- **Version compatibility** — The `@host-shell/types` package versions its API. Pin to a specific major version to avoid breaking changes.
