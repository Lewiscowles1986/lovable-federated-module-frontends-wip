import { useState, useEffect, ComponentType } from "react";
import { RemoteApp } from "@/types/app-registry";
import { FallbackModule } from "@/mocks/remote-components/FallbackModule";

interface FederatedAppState {
  Component: ComponentType | null;
  loading: boolean;
  error: string | null;
}

export function useFederatedApp(app: RemoteApp | null): FederatedAppState {
  const [state, setState] = useState<FederatedAppState>({
    Component: null,
    loading: false,
    error: null,
  });

  useEffect(() => {
    if (!app) {
      setState({ Component: null, loading: false, error: null });
      return;
    }

    setState({ Component: null, loading: true, error: null });

    const loadRemoteModule = async () => {
      try {
        // Step 1: Fetch the manifest to get the remote entry URL
        const manifestRes = await fetch(`/api/apps/${app.id}/manifest`);
        if (!manifestRes.ok) {
          throw new Error(`Manifest fetch failed: ${manifestRes.status}`);
        }
        const manifest = await manifestRes.json();
        const remoteEntryUrl = manifest.remoteEntry; // e.g., "http://localhost:3001/remoteEntry.js"

        // Step 2: Dynamically load the remoteEntry.js script
        await loadScript(remoteEntryUrl);

        // Step 3: Initialize the shared scope (required for Module Federation)
        await initializeSharedScope();

        // Step 4: Get the container from the loaded remote entry
        const container = (window as any)[app.id]; // e.g., window["analytics-dashboard"]
        if (!container) {
          throw new Error(
            `Remote container "${app.id}" not found. Make sure remoteEntry.js exports it.`
          );
        }

        // Step 5: Initialize the container
        await container.init((window as any).__webpack_share_scopes__.default);

        // Step 6: Get the factory for the specific module (e.g., "./App")
        const factory = await container.get(manifest.exposedModule || "./App");
        const Module = factory();

        // Step 7: Extract the default export or the component
        const Component = Module.default || Module;

        if (!Component || typeof Component !== "function") {
          throw new Error(
            `Invalid component exported from remote module "${app.id}"`
          );
        }

        setState({ Component, loading: false, error: null });
      } catch (e) {
        console.error("Failed to load remote module:", e);
        setState({
          Component: null,
          loading: false,
          error:
            e instanceof Error ? e.message : "Failed to load remote module",
        });
      }
    };

    loadRemoteModule();
  }, [app?.id]);

  return state;
}

/**
 * Dynamically load a script by URL
 */
function loadScript(url: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = url;
    script.type = "text/javascript";
    script.async = true;

    script.onload = () => resolve();
    script.onerror = () =>
      reject(new Error(`Failed to load script from ${url}`));

    document.head.appendChild(script);
  });
}

/**
 * Initialize the shared scope for Module Federation
 */
async function initializeSharedScope(): Promise<void> {
  if (!(window as any).__webpack_share_scopes__) {
    (window as any).__webpack_share_scopes__ = { default: {} };
  }
}
