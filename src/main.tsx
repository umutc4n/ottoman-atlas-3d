import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { App } from './App';
import { I18nProvider } from './i18n/I18nContext';
import { LocalizationService } from './i18n/LocalizationService';

const rootEl = document.getElementById('root');
if (!rootEl) {
  throw new Error('Root element #root not found');
}

const localizationService = new LocalizationService();

createRoot(rootEl).render(
  <StrictMode>
    <I18nProvider service={localizationService}>
      <App />
    </I18nProvider>
  </StrictMode>
);
