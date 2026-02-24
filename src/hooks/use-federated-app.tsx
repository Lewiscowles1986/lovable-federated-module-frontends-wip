import { useState, useEffect, ComponentType } from "react";
import { RemoteApp } from "@/types/app-registry";

// Simulated remote module components
import { DashboardWidget } from "@/mocks/remote-components/DashboardWidget";
import { SettingsPanel } from "@/mocks/remote-components/SettingsPanel";
import { UserProfile } from "@/mocks/remote-components/UserProfile";
import { AnalyticsDashboard } from "../../examples/analytics-dashboard/src/App";
import { FallbackModule } from "@/mocks/remote-components/FallbackModule";

const moduleRegistry: Record<string, ComponentType> = {
  "dashboard-widget": DashboardWidget,
  "settings-panel": SettingsPanel,
  "user-profile": UserProfile,
  "analytics-dashboard": AnalyticsDashboard,
};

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

    // Simulate fetching the manifest then loading the module
    const load = async () => {
      try {
        const res = await fetch(`/api/apps/${app.id}/manifest`);
        if (!res.ok) throw new Error(`Manifest fetch failed: ${res.status}`);
        await res.json();

        // Simulate module resolution delay
        await new Promise((r) => setTimeout(r, 600 + Math.random() * 400));

        const Component = moduleRegistry[app.id] || FallbackModule;
        setState({ Component, loading: false, error: null });
      } catch (e) {
        setState({
          Component: null,
          loading: false,
          error: e instanceof Error ? e.message : "Failed to load remote module",
        });
      }
    };

    load();
  }, [app?.id]);

  return state;
}
