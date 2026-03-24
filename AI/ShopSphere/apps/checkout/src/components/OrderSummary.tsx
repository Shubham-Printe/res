import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Divider,
  Box,
} from '@mui/material';
import { useCartStore } from '@shopsphere/shared';

const OrderSummary: React.FC = () => {
  const { items, getTotalPrice } = useCartStore();
  
  const totalPrice = getTotalPrice();
  const shipping = totalPrice > 100 ? 0 : 9.99;
  const tax = totalPrice * 0.08;
  const finalTotal = totalPrice + shipping + tax;

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Order Summary
        </Typography>
        
        <List>
          {items.map((item) => (
            <ListItem key={item.product.id} sx={{ px: 0 }}>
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
                secondary={`Quantity: ${item.quantity}`}
                sx={{ ml: 2 }}
              />
              <Typography variant="body2" fontWeight="medium">
                ${(item.product.price * item.quantity).toFixed(2)}
              </Typography>
            </ListItem>
          ))}
        </List>
        
        <Divider sx={{ my: 2 }} />
        
        <Box display="flex" justifyContent="space-between" mb={1}>
          <Typography variant="body2">Subtotal</Typography>
          <Typography variant="body2">${totalPrice.toFixed(2)}</Typography>
        </Box>
        
        <Box display="flex" justifyContent="space-between" mb={1}>
          <Typography variant="body2">Shipping</Typography>
          <Typography variant="body2" color={shipping === 0 ? 'success.main' : 'text.primary'}>
            {shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}
          </Typography>
        </Box>
        
        <Box display="flex" justifyContent="space-between" mb={2}>
          <Typography variant="body2">Tax</Typography>
          <Typography variant="body2">${tax.toFixed(2)}</Typography>
        </Box>
        
        <Divider sx={{ mb: 2 }} />
        
        <Box display="flex" justifyContent="space-between">
          <Typography variant="h6" fontWeight="bold">Total</Typography>
          <Typography variant="h6" fontWeight="bold" color="primary">
            ${finalTotal.toFixed(2)}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default OrderSummary;
