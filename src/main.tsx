import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { IntlProvider } from 'react-intl';
import English from './lang/en.json';
import German from './lang/de.json';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

// 🔹 Unterstützte Sprachen (Füge weitere Sprachen hier hinzu, falls nötig)
const SUPPORTED_LANGUAGES = ['en', 'de'];

// 🔹 Gespeicherte oder automatisch erkannte Sprache abrufen
const storedLanguage = localStorage.getItem('language') || navigator.language.split('-')[0];

// 🔹 Standard-Sprache auf Englisch setzen, falls nicht unterstützt
const language = SUPPORTED_LANGUAGES.includes(storedLanguage) ? storedLanguage : 'en';

// 🔹 Sprachdateien setzen
const messages = language === 'de' ? German : English;

// 🔹 Setzt das `lang`-Attribut im HTML-Tag (Dynamische Sprache)
document.documentElement.lang = language;

// 🔹 React Query Client für API-Requests
const queryClient = new QueryClient();

// 🔹 Render-Funktion
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <IntlProvider locale={language} messages={messages}>
      <QueryClientProvider client={queryClient}>
        <App />
      </QueryClientProvider>
    </IntlProvider>
  </StrictMode>
);
