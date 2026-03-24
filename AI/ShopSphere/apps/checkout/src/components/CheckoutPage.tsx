import React from 'react';
import { Box, Typography } from '@mui/material';
import CheckoutView from './CheckoutView';

const CheckoutPage: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Checkout
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Complete your order and secure payment
      </Typography>
      <CheckoutView />
    </Box>
  );
};

export default CheckoutPage;
