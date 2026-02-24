import { useEffect, useState } from "react";
import * as LucideIcons from "lucide-react";
import { RemoteApp } from "@/types/app-registry";
import { AddAppDialog } from "./AddAppDialog";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  SidebarFooter,
  SidebarSeparator,
} from "@/components/ui/sidebar";
import { Skeleton } from "@/components/ui/skeleton";

interface AppSidebarProps {
  selectedAppId: string | null;
  onSelectApp: (app: RemoteApp) => void;
}

function getIcon(iconName: string) {
  const icons = LucideIcons as unknown as Record<string, React.ComponentType<{ className?: string }>>;
  return icons[iconName] || LucideIcons.Box;
}

export function AppSidebar({ selectedAppId, onSelectApp }: AppSidebarProps) {
  const [apps, setApps] = useState<RemoteApp[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchApps = async () => {
    try {
      const res = await fetch("/api/apps");
      if (!res.ok) throw new Error(`Failed: ${res.status}`);
      const data = await res.json();
      setApps(data);
    } catch (e) {
      console.error("Failed to fetch apps", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchApps();
  }, []);

  return (
    <Sidebar>
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2">
          <LucideIcons.Blocks className="h-6 w-6 text-primary" />
          <span className="font-bold text-lg">MF Shell</span>
        </div>
      </SidebarHeader>
      <SidebarSeparator />
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Remote Apps</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {loading
                ? Array.from({ length: 3 }).map((_, i) => (
                    <SidebarMenuItem key={i}>
                      <div className="flex items-center gap-2 px-2 py-1.5">
                        <Skeleton className="h-4 w-4 rounded" />
                        <Skeleton className="h-4 w-24" />
                      </div>
                    </SidebarMenuItem>
                  ))
                : apps.map((app) => {
                    const Icon = getIcon(app.icon);
                    return (
                      <SidebarMenuItem key={app.id}>
                        <SidebarMenuButton
                          isActive={selectedAppId === app.id}
                          onClick={() => onSelectApp(app)}
                          tooltip={app.description}
                        >
                          <Icon className="h-4 w-4" />
                          <span>{app.name}</span>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    );
                  })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarSeparator />
      <SidebarFooter className="p-2">
        <AddAppDialog onAppAdded={fetchApps} />
      </SidebarFooter>
    </Sidebar>
  );
}
