import { http, HttpResponse } from "msw";
import { mockApps, mockManifests } from "./data";
import { RemoteApp } from "@/types/app-registry";

// In-memory store (session-persistent)
const apps = [...mockApps];

export const handlers = [
  // GET /api/apps — list all registered apps
  http.get("/api/apps", () => {
    return HttpResponse.json(apps);
  }),

  // GET /api/apps/:id/manifest — get MF manifest for a specific app
  http.get("/api/apps/:id/manifest", ({ params }) => {
    const { id } = params;
    const manifest = mockManifests[id as string];
    if (!manifest) {
      return HttpResponse.json({ error: "App not found" }, { status: 404 });
    }
    return HttpResponse.json(manifest);
  }),

  // POST /api/apps — register a new app
  http.post("/api/apps", async ({ request }) => {
    const body = (await request.json()) as Partial<RemoteApp>;
    const newApp: RemoteApp = {
      id: body.id || `app-${Date.now()}`,
      name: body.name || "New App",
      description: body.description || "A dynamically registered app",
      icon: body.icon || "Box",
      remoteEntryUrl: body.remoteEntryUrl || `/remotes/${body.id || "new"}/remoteEntry.js`,
      exposedModule: body.exposedModule || "./App",
      status: "available",
    };
    apps.push(newApp);
    return HttpResponse.json(newApp, { status: 201 });
  }),
];
