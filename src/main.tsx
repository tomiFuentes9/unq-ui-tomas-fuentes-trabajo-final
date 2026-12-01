import { createRoot } from "react-dom/client";
import { LeaderboardProvider } from "./context/LeaderboardContext.tsx";
import "./index.css";
import App from "./App.tsx";

createRoot(document.getElementById("root")!).render(
  <LeaderboardProvider>
    <App />
  </LeaderboardProvider>,
);
