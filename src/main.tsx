import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { IntlProvider } from "react-intl";
import English from "./lang/en.json";
import German from "./lang/de.json";

const storedLanguage =
  localStorage.getItem("language") || navigator.language.split("-")[0];

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <IntlProvider
      locale={storedLanguage}
      messages={storedLanguage === "de" ? German : English}
    >
      <App />
    </IntlProvider>
  </StrictMode>
);
