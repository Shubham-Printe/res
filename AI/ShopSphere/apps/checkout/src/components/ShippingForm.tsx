import React, { useState, useEffect } from 'react';
import {
  Card,
  CardContent,
  Typography,
  TextField,
  Grid,
  Box,
} from '@mui/material';
import { ShippingAddress, useUserStore } from '@shopsphere/shared';

interface ShippingFormProps {
  onAddressChange: (address: ShippingAddress) => void;
}

const ShippingForm: React.FC<ShippingFormProps> = ({ onAddressChange }) => {
  const { shippingAddress, setShippingAddress } = useUserStore();
  
  const [address, setAddress] = useState<ShippingAddress>(
    shippingAddress || {
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: 'United States',
    }
  );

  // Ensure parent component is notified of initial address state
  useEffect(() => {
    onAddressChange(address);
  }, []); // Run once on mount

  // Validate address completeness
  const isAddressComplete = () => {
    return address.street.trim() !== '' && 
           address.city.trim() !== '' && 
           address.state.trim() !== '' && 
           address.zipCode.trim() !== '' && 
           address.country.trim() !== '';
  };

  const handleChange = (field: keyof ShippingAddress) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const newAddress = { ...address, [field]: event.target.value };
    console.log('Address field changed:', { field, value: event.target.value, newAddress });
    setAddress(newAddress);
    setShippingAddress(newAddress);
    onAddressChange(newAddress);
  };

  return (
    <Card>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          Shipping Address
        </Typography>
        
        {!isAddressComplete() && (
          <Box sx={{ mb: 2, p: 1, bgcolor: 'warning.light', borderRadius: 1 }}>
            <Typography variant="body2" color="warning.contrastText">
              Please fill in all required fields to continue
            </Typography>
          </Box>
        )}
        
        <Box component="form" noValidate>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                label="Street Address"
                value={address.street}
                onChange={handleChange('street')}
                error={address.street.trim() === ''}
                helperText={address.street.trim() === '' ? 'Street address is required' : ''}
              />
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <TextField
                required
                fullWidth
                label="City"
                value={address.city}
                onChange={handleChange('city')}
                error={address.city.trim() === ''}
                helperText={address.city.trim() === '' ? 'City is required' : ''}
              />
            </Grid>
            
            <Grid item xs={12} sm={3}>
              <TextField
                required
                fullWidth
                label="State"
                value={address.state}
                onChange={handleChange('state')}
                error={address.state.trim() === ''}
                helperText={address.state.trim() === '' ? 'State is required' : ''}
              />
            </Grid>
            
            <Grid item xs={12} sm={3}>
              <TextField
                required
                fullWidth
                label="ZIP Code"
                value={address.zipCode}
                onChange={handleChange('zipCode')}
                error={address.zipCode.trim() === ''}
                helperText={address.zipCode.trim() === '' ? 'ZIP code is required' : ''}
              />
            </Grid>
            
            <Grid item xs={12}>
              <TextField
                required
                fullWidth
                label="Country"
                value={address.country}
                onChange={handleChange('country')}
              />
            </Grid>
          </Grid>
        </Box>
      </CardContent>
    </Card>
  );
};

export default ShippingForm;
