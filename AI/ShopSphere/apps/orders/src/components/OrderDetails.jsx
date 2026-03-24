import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { ArrowBack as ArrowBackIcon } from '@mui/icons-material';

const OrderDetails = ({ orderId, onBack }) => {
  return (
    <Box sx={{ p: 3 }}>
      <Button onClick={onBack} startIcon={<ArrowBackIcon />} sx={{ mb: 2 }}>
        Back to Orders
      </Button>
      
      <Typography variant="h4" gutterBottom>
        Order #{orderId}
      </Typography>
      
      <Typography variant="body1">
        Order details will be displayed here.
      </Typography>
    </Box>
  );
};

export default OrderDetails;
