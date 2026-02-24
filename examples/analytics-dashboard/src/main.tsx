import React from "react";
import ReactDOM from "react-dom/client";
import { AnalyticsDashboard } from "./App";

/**
 * Standalone entry point for local development.
 * When loaded as a federated remote, the host imports ./App directly —
 * this file is only used by `npm run dev` / `vite dev`.
 */
ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <div style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
      <AnalyticsDashboard />
    </div>
  </React.StrictMode>
);
