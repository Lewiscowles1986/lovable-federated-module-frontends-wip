import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

async function bootstrap() {
  // Always start MSW — it intercepts only matched routes, bypasses everything else.
  // When a real backend is available, remove this block or gate behind an env var.
  const { worker } = await import("./mocks/browser");
  await worker.start({
    serviceWorker: {
      options: {
        scope: '/',
      },
    },
    onUnhandledRequest: "bypass",
  });

  createRoot(document.getElementById("root")!).render(<App />);
}

bootstrap();
