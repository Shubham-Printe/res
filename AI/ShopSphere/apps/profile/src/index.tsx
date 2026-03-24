import React from 'react';
import ReactDOM from 'react-dom/client';
import StandaloneApp from './App';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { theme } from '@shopsphere/shared';

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <ThemeProvider theme={theme}>
    <CssBaseline />
    <StandaloneApp />
  </ThemeProvider>
);
