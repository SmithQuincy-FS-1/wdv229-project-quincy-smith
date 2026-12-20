import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";

// Apply saved theme immediately on load
const savedSettings = JSON.parse(localStorage.getItem("flavorFinderSettings") || "{}");
document.body.dataset.theme = savedSettings.darkTheme ? "dark" : "light";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <App />
  </StrictMode>
);