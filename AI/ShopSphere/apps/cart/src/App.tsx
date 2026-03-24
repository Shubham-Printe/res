import React from 'react';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { theme } from '@shopsphere/shared';
import CartView from './components/CartView';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <CartView />
      </ThemeProvider>
    </BrowserRouter>
  );
};

export default App;
