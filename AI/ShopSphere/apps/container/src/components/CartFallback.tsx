import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Alert,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Divider,
  Paper,
} from '@mui/material';
import { ArrowBack, ShoppingCartCheckout, Refresh } from '@mui/icons-material';
import { useCartStore } from '@shopsphere/shared';

const CartFallback: React.FC = () => {
  const navigate = useNavigate();
  const { items, getTotalPrice, getTotalItems } = useCartStore();
  
  const totalPrice = getTotalPrice();
  const totalItems = getTotalItems();

  const handleContinueShopping = () => {
    navigate('/');
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  const handleRefresh = () => {
    window.location.reload();
  };

  return (
    <Box>
      <Alert severity="warning" sx={{ mb: 3 }}>
        <Typography variant="h6" gutterBottom>
          Cart Service Temporarily Unavailable
        </Typography>
        <Typography variant="body2">
          The cart interface is currently down, but your items are safe! You can still view them below and proceed to checkout.
        </Typography>
      </Alert>

      {items.length === 0 ? (
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="h6" gutterBottom>
            Your cart is empty
          </Typography>
          <Typography variant="body2" color="text.secondary" paragraph>
            Add some items to your cart to see them here.
          </Typography>
          <Button
            variant="contained"
            startIcon={<ArrowBack />}
            onClick={handleContinueShopping}
          >
            Continue Shopping
          </Button>
        </Paper>
      ) : (
        <>
          <Typography variant="h4" gutterBottom>
            Your Cart ({totalItems} items)
          </Typography>
          
          <Paper sx={{ mb: 3 }}>
            <List>
              {items.map((item, index) => (
                <React.Fragment key={item.product.id}>
                  <ListItem>
                    <ListItemAvatar>
                      <Avatar
                        src={item.product.image}
                        alt={item.product.name}
                        variant="rounded"
                        sx={{ width: 56, height: 56 }}
                      />
                    </ListItemAvatar>
                    <ListItemText
                      primary={item.product.name}
                      secondary={`Quantity: ${item.quantity} × $${item.product.price}`}
                      sx={{ ml: 2 }}
                    />
                    <Typography variant="h6" color="primary">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </Typography>
                  </ListItem>
                  {index < items.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </List>
            
            <Box sx={{ p: 2, bgcolor: 'grey.50' }}>
              <Typography variant="h6" textAlign="right">
                Total: ${totalPrice.toFixed(2)}
              </Typography>
            </Box>
          </Paper>

          <Box display="flex" gap={2} justifyContent="space-between">
            <Button
              variant="outlined"
              startIcon={<ArrowBack />}
              onClick={handleContinueShopping}
            >
              Continue Shopping
            </Button>
            
            <Box display="flex" gap={2}>
              <Button
                variant="outlined"
                startIcon={<Refresh />}
                onClick={handleRefresh}
              >
                Retry Cart
              </Button>
              <Button
                variant="contained"
                startIcon={<ShoppingCartCheckout />}
                onClick={handleCheckout}
                size="large"
              >
                Proceed to Checkout
              </Button>
            </Box>
          </Box>
        </>
      )}
    </Box>
  );
};

export default CartFallback;
