import React from 'react';
import { Box, Typography } from '@mui/material';
import ProductGrid from './ProductGrid';

const ProductList: React.FC = () => {
  return (
    <Box>
      <Typography variant="h4" component="h1" gutterBottom>
        Product Catalog
      </Typography>
      <Typography variant="body1" color="text.secondary" paragraph>
        Discover our amazing collection of products
      </Typography>
      <ProductGrid />
    </Box>
  );
};

export default ProductList;
