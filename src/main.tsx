import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { IntlProvider } from "react-intl";
import English from "./lang/en.json";
import German from "./lang/de.json";
import { flattenMessages } from "./utils/flattenMessages";

const locale = navigator.language.split("-")[0];
const messages: { [key: string]: Record<string, string> } = {
  en: flattenMessages(English),
  de: flattenMessages(German),
};

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <IntlProvider locale={locale} messages={messages[locale] || messages.en}>
      <App />
    </IntlProvider>
  </StrictMode>
);
