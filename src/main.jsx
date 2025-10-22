import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./App.css";
import App from "./App.jsx";

import { TodoProvider } from "./contexts/TodoContext"; 
import { i18n, I18nProvider, activate } from "./i18n";

activate("fr");

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <I18nProvider i18n={i18n}>
      <TodoProvider>
        <App />
      </TodoProvider>
    </I18nProvider>
  </StrictMode>,
);