import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { theme } from '@shopsphere/shared';
import CheckoutView from './components/CheckoutView';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <CheckoutView />
      </ThemeProvider>
    </BrowserRouter>
  );
};

export default App;
