import React from 'react';
import { Badge, IconButton, Tooltip } from '@mui/material';
import { ShoppingCart } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import { useCartStore } from '@shopsphere/shared';

const CartWidget: React.FC = () => {
  const navigate = useNavigate();
  const { getTotalItems } = useCartStore();
  const totalItems = getTotalItems();

  const handleCartClick = () => {
    navigate('/cart');
  };

  return (
    <Tooltip title={`Cart (${totalItems} items)`}>
      <IconButton
        color="inherit"
        onClick={handleCartClick}
        sx={{ ml: 2 }}
      >
        <Badge badgeContent={totalItems} color="error">
          <ShoppingCart />
        </Badge>
      </IconButton>
    </Tooltip>
  );
};

export default CartWidget;
