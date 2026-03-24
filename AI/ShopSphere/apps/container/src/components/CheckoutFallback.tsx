import React from 'react';
import { Box, Typography, Button, Alert, List, ListItem, ListItemText, Divider, Avatar, Paper } from '@mui/material';
import { Payment, ArrowBack, Refresh, ShoppingCart } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '@shopsphere/shared';

const CheckoutFallback: React.FC = () => {
  const navigate = useNavigate();
  const cartItems = useCartStore((state) => state.items);
  const total = cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const handleGoHome = () => {
    navigate('/');
  };

  const handleGoToCart = () => {
    navigate('/cart');
  };

  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <Box
      display="flex"
      flexDirection="column"
      justifyContent="center"
      alignItems="center"
      minHeight="400px"
      gap={3}
      p={3}
    >
      <Alert severity="error" sx={{ maxWidth: 600, width: '100%' }}>
        <Typography variant="h6" gutterBottom>
          Checkout Service Temporarily Unavailable
        </Typography>
        <Typography variant="body2">
          We're sorry, our payment processing system is currently experiencing issues. 
          This might be due to maintenance or a temporary technical problem. Your cart items are safe and saved.
        </Typography>
      </Alert>

      {cartItems.length > 0 ? (
        <Paper elevation={2} sx={{ width: '100%', maxWidth: 600, p: 3 }}>
          <Typography variant="h6" gutterBottom display="flex" alignItems="center" gap={1}>
            <ShoppingCart />
            Your Order Summary ({cartItems.length} items)
          </Typography>
          <Typography variant="body2" color="text.secondary" mb={2}>
            Your items are safely stored and will be available when checkout is restored.
          </Typography>
          
          <List>
            {cartItems.map((item) => (
              <React.Fragment key={item.product.id}>
                <ListItem sx={{ px: 0 }}>
                  <Avatar src={item.product.image} alt={item.product.name} sx={{ mr: 2 }} />
                  <ListItemText
                    primary={item.product.name}
                    secondary={`Quantity: ${item.quantity} x $${item.product.price.toFixed(2)}`}
                  />
                  <Typography variant="body1" fontWeight="bold">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </Typography>
                </ListItem>
                <Divider variant="inset" component="li" />
              </React.Fragment>
            ))}
          </List>
          
          <Box display="flex" justifyContent="space-between" alignItems="center" mt={2} pt={2} borderTop="1px solid #e0e0e0">
            <Typography variant="h6">Total:</Typography>
            <Typography variant="h6" fontWeight="bold" color="primary">
              ${total.toFixed(2)}
            </Typography>
          </Box>
        </Paper>
      ) : (
        <Paper elevation={1} sx={{ p: 3, textAlign: 'center', maxWidth: 400 }}>
          <Typography variant="body1" color="text.secondary">
            Your cart is empty. Add some items to proceed with checkout when the service is restored.
          </Typography>
        </Paper>
      )}

      <Box display="flex" gap={2} mt={2} flexWrap="wrap" justifyContent="center">
        <Button
          variant="contained"
          startIcon={<ArrowBack />}
          onClick={handleGoHome}
          size="large"
        >
          Continue Shopping
        </Button>
        
        {cartItems.length > 0 && (
          <Button
            variant="outlined"
            startIcon={<ShoppingCart />}
            onClick={handleGoToCart}
            size="large"
          >
            View Cart
          </Button>
        )}
        
        <Button
          variant="outlined"
          startIcon={<Refresh />}
          onClick={handleRefresh}
          size="large"
        >
          Try Again
        </Button>
      </Box>

      <Box textAlign="center" mt={2}>
        <Typography variant="caption" color="text.secondary" display="block">
          💳 Payment processing will resume once our checkout service is restored
        </Typography>
        <Typography variant="caption" color="text.secondary" display="block">
          🛡️ Your cart items and personal data remain secure
        </Typography>
        <Typography variant="caption" color="text.secondary" display="block">
          ⏰ Please try again in a few minutes
        </Typography>
      </Box>
    </Box>
  );
};

export default CheckoutFallback;
