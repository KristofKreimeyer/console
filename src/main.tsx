import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { IntlProvider } from "react-intl";
import English from "./lang/en.json";
import German from "./lang/de.json";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const storedLanguage =
  localStorage.getItem("language") || navigator.language.split("-")[0];
const queryClient = new QueryClient();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <IntlProvider
      locale={storedLanguage}
      messages={storedLanguage === "de" ? German : English}
    >
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </IntlProvider>
  </StrictMode>
);
