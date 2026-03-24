import React from 'react';
import {
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
  Box,
  IconButton,
  ButtonGroup,
} from '@mui/material';
import { AddShoppingCart, Add, Remove } from '@mui/icons-material';
import { Product, useCartStore, useProductStore } from '@shopsphere/shared';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem, getItemQuantity, incrementItem, decrementItem } = useCartStore();
  const { updateProductStock, getProduct } = useProductStore();
  
  // Get current product data from store (with updated stock)
  const currentProduct = getProduct(product.id) || product;
  const cartQuantity = getItemQuantity(product.id);

  const handleAddToCart = () => {
    if (currentProduct.stock > 0) {
      addItem(currentProduct);
      // Decrease stock by 1
      updateProductStock(product.id, currentProduct.stock - 1);
    }
  };

  const handleIncrement = () => {
    if (currentProduct.stock > 0) {
      incrementItem(product.id);
      // Decrease stock by 1
      updateProductStock(product.id, currentProduct.stock - 1);
    }
  };

  const handleDecrement = () => {
    decrementItem(product.id);
    // Increase stock by 1
    updateProductStock(product.id, currentProduct.stock + 1);
  };

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.2s ease-in-out',
        '&:hover': {
          transform: 'translateY(-4px)',
        },
      }}
    >
      <CardMedia
        component="img"
        height="200"
        image={product.image}
        alt={product.name}
        sx={{ objectFit: 'cover' }}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Box display="flex" justifyContent="space-between" alignItems="start" mb={1}>
          <Typography gutterBottom variant="h6" component="div" noWrap>
            {product.name}
          </Typography>
          <Chip
            label={product.category}
            size="small"
            color="primary"
            variant="outlined"
          />
        </Box>
        <Typography variant="body2" color="text.secondary" paragraph>
          {product.description}
        </Typography>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Typography variant="h6" color="primary" fontWeight="bold">
            ${currentProduct.price}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Stock: {currentProduct.stock}
          </Typography>
        </Box>
      </CardContent>
      <CardActions sx={{ p: 2, pt: 0 }}>
        {cartQuantity === 0 ? (
          <Button
            variant="contained"
            fullWidth
            startIcon={<AddShoppingCart />}
            onClick={handleAddToCart}
            disabled={currentProduct.stock === 0}
          >
            {currentProduct.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
          </Button>
        ) : (
          <Box display="flex" alignItems="center" justifyContent="center" width="100%" gap={1}>
            <IconButton
              onClick={handleDecrement}
              size="small"
              color="primary"
            >
              <Remove />
            </IconButton>
            <Typography variant="h6" sx={{ minWidth: '40px', textAlign: 'center' }}>
              {cartQuantity}
            </Typography>
            <IconButton
              onClick={handleIncrement}
              size="small"
              color="primary"
              disabled={currentProduct.stock === 0}
            >
              <Add />
            </IconButton>
          </Box>
        )}
      </CardActions>
    </Card>
  );
};

export default ProductCard;
