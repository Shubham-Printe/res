import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Card,
  CardContent,
  Typography,
  Button,
  Divider,
  Box,
} from '@mui/material';
import { ShoppingCartCheckout } from '@mui/icons-material';
import { useCartStore } from '@shopsphere/shared';

const CartSummary: React.FC = () => {
  const navigate = useNavigate();
  const { items, getTotalPrice, getTotalItems } = useCartStore();
  
  const totalPrice = getTotalPrice();
  const totalItems = getTotalItems();
  const shipping = totalPrice > 100 ? 0 : 9.99;
  const tax = totalPrice * 0.08; // 8% tax
  const finalTotal = totalPrice + shipping + tax;

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (items.length === 0) {
    return null;
  }

  return (
    <Card sx={{ position: 'sticky', top: 20 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Order Summary
        </Typography>
        
        <Box display="flex" justifyContent="space-between" mb={1}>
          <Typography variant="body2">
            Items ({totalItems})
          </Typography>
          <Typography variant="body2">
            ${totalPrice.toFixed(2)}
          </Typography>
        </Box>
        
        <Box display="flex" justifyContent="space-between" mb={1}>
          <Typography variant="body2">
            Shipping
          </Typography>
          <Typography variant="body2" color={shipping === 0 ? 'success.main' : 'text.primary'}>
            {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
          </Typography>
        </Box>
        
        <Box display="flex" justifyContent="space-between" mb={2}>
          <Typography variant="body2">
            Tax
          </Typography>
          <Typography variant="body2">
            ${tax.toFixed(2)}
          </Typography>
        </Box>
        
        <Divider sx={{ mb: 2 }} />
        
        <Box display="flex" justifyContent="space-between" mb={3}>
          <Typography variant="h6" fontWeight="bold">
            Total
          </Typography>
          <Typography variant="h6" fontWeight="bold" color="primary">
            ${finalTotal.toFixed(2)}
          </Typography>
        </Box>
        
        {totalPrice < 100 && (
          <Typography variant="body2" color="text.secondary" mb={2}>
            Add ${(100 - totalPrice).toFixed(2)} more for free shipping!
          </Typography>
        )}
        
        <Button
          variant="contained"
          fullWidth
          size="large"
          startIcon={<ShoppingCartCheckout />}
          onClick={handleCheckout}
        >
          Proceed to Checkout
        </Button>
      </CardContent>
    </Card>
  );
};

export default CartSummary;
