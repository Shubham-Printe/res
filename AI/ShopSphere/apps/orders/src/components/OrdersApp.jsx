import React from 'react';
import { Box } from '@mui/material';
import OrdersList from './OrdersList';

const OrdersApp = () => {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <OrdersList />
    </Box>
  );
};

export default OrdersApp;
