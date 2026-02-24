
# Micro-Frontend Host Shell with Module Federation 2.0

## Overview
A React + Vite shell application that acts as a micro-frontend host. It dynamically discovers and loads remote apps using Module Federation 2.0, with MSW providing a fully mocked app registry and manifest service so everything works offline/standalone.

## Pages & Layout

### Shell Layout
- **Sidebar** (using shadcn Sidebar): Lists all discovered remote apps fetched from the mock registry. Each entry shows an icon and app name. Clicking an app loads it into the main content area.
- **Header bar**: Contains a sidebar toggle trigger and the name of the currently loaded app.
- **Main content area**: Renders the currently selected remote micro-frontend. Shows a welcome/empty state when no app is selected.

### App Registry Page (optional)
- A simple admin-style view where you can see all registered apps and their status (loaded, error, etc.)

## Mock Service Worker (MSW) Setup

### Mocked Endpoints
1. **`GET /api/apps`** — Returns a list of available remote apps with metadata (name, description, icon, remote entry URL, exposed module name)
2. **`GET /api/apps/:id/manifest`** — Returns a Module Federation manifest/remoteEntry config for a specific app
3. **`POST /api/apps`** — Simulates registering a new remote app to the registry (persists in memory during session)

### Mock Remote Modules
- MSW will serve fake `remoteEntry.js` files and module content so that the federation loader can resolve them
- 2-3 pre-configured sample apps in the mock data (e.g., "Dashboard Widget", "Settings Panel", "User Profile")

## Module Federation 2.0 Integration

- Configure `@module-federation/vite` plugin in the Vite config as a **host**
- Dynamic remote loading: remotes are not hardcoded — they're fetched from the registry API at runtime
- A `useFederatedApp` hook that takes a remote config and returns the loaded component (with loading/error states)
- The host exposes shared dependencies (React, React DOM, React Router) so remotes can share them

## Key Features

1. **Dynamic app discovery**: Sidebar populates from the mocked `/api/apps` endpoint
2. **Lazy loading**: Remote apps load on-demand when selected
3. **Add new app**: A dialog/form in the sidebar to "register" a new fake app via the mock POST endpoint, which then appears in the sidebar
4. **Error boundaries**: Graceful fallback UI if a remote fails to load
5. **Loading states**: Skeleton/spinner while remote modules are being fetched

## Design
- Clean, minimal design using shadcn/ui components
- Sidebar with collapsible support
- Toast notifications for app load success/failure
