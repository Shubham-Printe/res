import React from 'react';
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  IconButton,
  Box,
  ButtonGroup,
  Button,
} from '@mui/material';
import { Delete, Add, Remove } from '@mui/icons-material';
import { CartItem as CartItemType, useCartStore } from '@shopsphere/shared';

interface CartItemProps {
  item: CartItemType;
}

const CartItem: React.FC<CartItemProps> = ({ item }) => {
  const { updateQuantity, removeItem } = useCartStore();

  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity <= 0) {
      removeItem(item.product.id);
    } else {
      updateQuantity(item.product.id, newQuantity);
    }
  };

  const itemTotal = item.product.price * item.quantity;

  return (
    <Card sx={{ display: 'flex', mb: 2 }}>
      <CardMedia
        component="img"
        sx={{ width: 120, height: 120 }}
        image={item.product.image}
        alt={item.product.name}
      />
      <CardContent sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <Box display="flex" justifyContent="space-between" alignItems="start">
          <Box flex={1}>
            <Typography variant="h6" component="div" gutterBottom>
              {item.product.name}
            </Typography>
            <Typography variant="body2" color="text.secondary" paragraph>
              {item.product.description}
            </Typography>
            <Typography variant="h6" color="primary" fontWeight="bold">
              ${item.product.price} each
            </Typography>
          </Box>
          <IconButton
            color="error"
            onClick={() => removeItem(item.product.id)}
            sx={{ ml: 2 }}
          >
            <Delete />
          </IconButton>
        </Box>
        
        <Box
          display="flex"
          justifyContent="space-between"
          alignItems="center"
          mt="auto"
        >
          <ButtonGroup size="small" variant="outlined">
            <Button
              onClick={() => handleQuantityChange(item.quantity - 1)}
              disabled={item.quantity <= 1}
            >
              <Remove />
            </Button>
            <Button disabled sx={{ minWidth: 60 }}>
              {item.quantity}
            </Button>
            <Button onClick={() => handleQuantityChange(item.quantity + 1)}>
              <Add />
            </Button>
          </ButtonGroup>
          
          <Typography variant="h6" fontWeight="bold">
            Total: ${itemTotal.toFixed(2)}
          </Typography>
        </Box>
      </CardContent>
    </Card>
  );
};

export default CartItem;
