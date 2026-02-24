import { useState } from "react";
import { Blocks, Loader2, AlertTriangle } from "lucide-react";
import { RemoteApp } from "@/types/app-registry";
import { useFederatedApp } from "@/hooks/use-federated-app";
import { ErrorBoundary } from "./ErrorBoundary";
import { AppSidebar } from "./AppSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";

export function ShellLayout() {
  const [selectedApp, setSelectedApp] = useState<RemoteApp | null>(null);
  const { Component, loading, error } = useFederatedApp(selectedApp);

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full">
        <AppSidebar
          selectedAppId={selectedApp?.id || null}
          onSelectApp={setSelectedApp}
        />
        <div className="flex-1 flex flex-col">
          {/* Header */}
          <header className="h-14 border-b flex items-center gap-3 px-4 bg-background">
            <SidebarTrigger />
            <div className="h-5 w-px bg-border" />
            <h1 className="text-sm font-medium">
              {selectedApp ? selectedApp.name : "Micro-Frontend Shell"}
            </h1>
          </header>

          {/* Main content */}
          <main className="flex-1 p-6">
            {!selectedApp && (
              <div className="flex flex-col items-center justify-center h-full text-center min-h-[60vh]">
                <Blocks className="h-16 w-16 text-muted-foreground/30 mb-4" />
                <h2 className="text-xl font-semibold text-foreground">Welcome to MF Shell</h2>
                <p className="text-muted-foreground mt-1 max-w-sm">
                  Select a remote app from the sidebar to load it here, or register a new one.
                </p>
              </div>
            )}

            {selectedApp && loading && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span className="text-sm">Loading {selectedApp.name}…</span>
                </div>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                  {Array.from({ length: 4 }).map((_, i) => (
                    <Skeleton key={i} className="h-32 rounded-lg" />
                  ))}
                </div>
              </div>
            )}

            {selectedApp && error && (
              <div className="flex flex-col items-center justify-center py-16 text-center">
                <AlertTriangle className="h-10 w-10 text-destructive mb-4" />
                <h3 className="text-lg font-semibold">Failed to load {selectedApp.name}</h3>
                <p className="text-sm text-muted-foreground mt-1">{error}</p>
              </div>
            )}

            {selectedApp && Component && !loading && !error && (
              <ErrorBoundary key={selectedApp.id}>
                <Component />
              </ErrorBoundary>
            )}
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
