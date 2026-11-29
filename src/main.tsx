import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';

// Fontes gratuitas (SIL Open Font License), servidas pelo próprio site
import '@fontsource-variable/bricolage-grotesque/index.css';
import '@fontsource/instrument-serif/latin-400.css';
import '@fontsource/instrument-serif/latin-400-italic.css';
import '@fontsource/dm-mono/latin-400.css';
import '@fontsource/dm-mono/latin-500.css';

import './styles/tokens.css';
import './styles/base.css';
import './styles/components.css';
import './styles/sections.css';
import './styles/case.css';

import { RouterProvider } from './lib/router';
import { App } from './App';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider>
      <App />
    </RouterProvider>
  </StrictMode>,
);
