import React from 'react';
import { ThemeProvider, CssBaseline } from '@mui/material';
import { theme } from '@shopsphere/shared';
import ProductGrid from './components/ProductGrid';

const App: React.FC = () => {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <ProductGrid />
    </ThemeProvider>
  );
};

export default App;
