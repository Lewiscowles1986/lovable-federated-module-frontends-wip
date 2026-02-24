export interface RemoteApp {
  id: string;
  name: string;
  description: string;
  icon: string; // lucide icon name
  remoteEntryUrl: string;
  exposedModule: string;
  status: "available" | "loading" | "loaded" | "error";
}

export interface RemoteManifest {
  id: string;
  name: string;
  remoteEntry: string;
  exposedModules: Record<string, string>;
  shared: string[];
}
