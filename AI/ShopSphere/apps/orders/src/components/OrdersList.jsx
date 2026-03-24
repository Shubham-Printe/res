import React from 'react';
import { Box, Typography, Card, CardContent } from '@mui/material';

const OrdersList = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        My Orders
      </Typography>
      
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>
            Order #ORD-001
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Wireless Bluetooth Headphones
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Total: $99.99
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Status: Delivered
          </Typography>
        </CardContent>
      </Card>
    </Box>
  );
};

export default OrdersList;
