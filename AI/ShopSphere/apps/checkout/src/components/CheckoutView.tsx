import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Typography,
  Button,
  Box,
  Grid,
  Stepper,
  Step,
  StepLabel,
  Paper,
  Alert,
} from '@mui/material';
import { ArrowBack, Payment } from '@mui/icons-material';
import { ShippingAddress, useCartStore } from '@shopsphere/shared';
import ShippingForm from './ShippingForm';
import PaymentForm from './PaymentForm';
import OrderSummary from './OrderSummary';

const steps = ['Shipping', 'Payment', 'Review'];

const CheckoutView: React.FC = () => {
  const navigate = useNavigate();
  const { items, clearCart } = useCartStore();
  const [activeStep, setActiveStep] = useState(0);
  const [shippingAddress, setShippingAddress] = useState<ShippingAddress | null>(null);
  const [isPaymentValid, setIsPaymentValid] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleNext = () => {
    setActiveStep((prevActiveStep) => prevActiveStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevActiveStep) => prevActiveStep - 1);
  };

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    
    // Simulate order processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Clear cart and redirect
    clearCart();
    setIsProcessing(false);
    
    // In a real app, you would redirect to an order confirmation page
    alert('Order placed successfully! Thank you for your purchase.');
    navigate('/');
  };

  const canProceed = () => {
    switch (activeStep) {
      case 0:
        const isValid = shippingAddress && 
               shippingAddress.street && 
               shippingAddress.city && 
               shippingAddress.state && 
               shippingAddress.zipCode;
        
        // Debug logging
        console.log('Address validation:', {
          shippingAddress,
          isValid,
          fields: {
            street: shippingAddress?.street,
            city: shippingAddress?.city,
            state: shippingAddress?.state,
            zipCode: shippingAddress?.zipCode,
            country: shippingAddress?.country
          }
        });
        
        return isValid;
      case 1:
        return isPaymentValid;
      default:
        return true;
    }
  };

  if (items.length === 0) {
    return (
      <Box textAlign="center" py={8}>
        <Typography variant="h4" gutterBottom>
          No items to checkout
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          Your cart is empty. Add some items before proceeding to checkout.
        </Typography>
        <Button
          variant="contained"
          onClick={() => navigate('/')}
          startIcon={<ArrowBack />}
        >
          Continue Shopping
        </Button>
      </Box>
    );
  }

  const renderStepContent = (step: number) => {
    switch (step) {
      case 0:
        return <ShippingForm onAddressChange={setShippingAddress} />;
      case 1:
        return <PaymentForm onPaymentChange={setIsPaymentValid} />;
      case 2:
        return (
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Review Your Order
            </Typography>
            <Alert severity="info" sx={{ mb: 2 }}>
              Please review your order details before placing your order.
            </Alert>
            {shippingAddress && (
              <Box mb={2}>
                <Typography variant="subtitle2" gutterBottom>
                  Shipping Address:
                </Typography>
                <Typography variant="body2">
                  {shippingAddress.street}<br />
                  {shippingAddress.city}, {shippingAddress.state} {shippingAddress.zipCode}<br />
                  {shippingAddress.country}
                </Typography>
              </Box>
            )}
          </Paper>
        );
      default:
        return 'Unknown step';
    }
  };

  return (
    <Box>
      <Box display="flex" alignItems="center" mb={3}>
        <Button
          startIcon={<ArrowBack />}
          onClick={() => navigate('/cart')}
        >
          Back to Cart
        </Button>
      </Box>

      <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Grid container spacing={3}>
        <Grid item xs={12} md={8}>
          {renderStepContent(activeStep)}
          
          {/* Debug panel for address validation */}
          {activeStep === 0 && (
            <Box sx={{ mt: 2, p: 2, bgcolor: 'grey.100', borderRadius: 1 }}>
              <Typography variant="subtitle2" gutterBottom>
                Debug: Address Validation Status
              </Typography>
              <Typography variant="body2">
                Street: {shippingAddress?.street || 'Empty'} | 
                City: {shippingAddress?.city || 'Empty'} | 
                State: {shippingAddress?.state || 'Empty'} | 
                ZIP: {shippingAddress?.zipCode || 'Empty'}
              </Typography>
              <Typography variant="body2" color={canProceed() ? 'success.main' : 'error.main'}>
                Can Proceed: {canProceed() ? 'Yes' : 'No'}
              </Typography>
            </Box>
          )}
          
          <Box sx={{ display: 'flex', flexDirection: 'row', pt: 2 }}>
            <Button
              color="inherit"
              disabled={activeStep === 0}
              onClick={handleBack}
              sx={{ mr: 1 }}
            >
              Back
            </Button>
            <Box sx={{ flex: '1 1 auto' }} />
            {activeStep === steps.length - 1 ? (
              <Button
                variant="contained"
                onClick={handlePlaceOrder}
                disabled={isProcessing}
                startIcon={<Payment />}
                size="large"
              >
                {isProcessing ? 'Processing...' : 'Place Order'}
              </Button>
            ) : (
              <Button
                variant="contained"
                onClick={handleNext}
                disabled={!canProceed()}
              >
                Next
              </Button>
            )}
          </Box>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <OrderSummary />
        </Grid>
      </Grid>
    </Box>
  );
};

export default CheckoutView;
