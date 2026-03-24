import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Typography,
  Button,
  Box,
  Grid,
  Paper,
} from '@mui/material';
import { ShoppingCart, ArrowBack } from '@mui/icons-material';
import { useCartStore } from '@shopsphere/shared';
import CartItem from './CartItem';
import CartSummary from './CartSummary';

const CartView: React.FC = () => {
  const navigate = useNavigate();
  const { items, clearCart } = useCartStore();

  const handleContinueShopping = () => {
    navigate('/');
  };

  if (items.length === 0) {
    return (
      <Box textAlign="center" py={8}>
        <ShoppingCart sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
        <Typography variant="h4" gutterBottom>
          Your cart is empty
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          Looks like you haven't added any items to your cart yet.
        </Typography>
        <Button
          variant="contained"
          size="large"
          onClick={handleContinueShopping}
          startIcon={<ArrowBack />}
        >
          Continue Shopping
        </Button>
      </Box>
    );
  }

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1">
          Shopping Cart
        </Typography>
        <Button
          variant="outlined"
          color="error"
          onClick={clearCart}
        >
          Clear Cart
        </Button>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          <Box>
            {items.map((item) => (
              <CartItem key={item.product.id} item={item} />
            ))}
          </Box>
          
          <Paper sx={{ p: 2, mt: 2 }}>
            <Button
              variant="outlined"
              startIcon={<ArrowBack />}
              onClick={handleContinueShopping}
            >
              Continue Shopping
            </Button>
          </Paper>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <CartSummary />
        </Grid>
      </Grid>
    </Box>
  );
};

export default CartView;
